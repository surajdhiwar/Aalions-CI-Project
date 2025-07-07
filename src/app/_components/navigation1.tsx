"use client";

import Link from "next/link";
import {
<<<<<<< HEAD
  Home,
  BookOpen,
  Globe,
  Info,
  CalendarCheck,
  FileText,
  GraduationCap,
=======
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
  UserCircle,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// Constants
const HOVER_DELAY = 100; // Hover delay in milliseconds
const LOGO_URL = "/placeholder.svg?height=32&width=120";

<<<<<<< HEAD
const navItems = [
=======
// Navigation items configuration
const NAV_ITEMS = [
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
  {
    label: "Study Abroad",
    dropdown: [
      { label: "UK", href: "/study-abroad/study-abroad-uk" },
      { label: "USA", href: "/study-abroad/usa" },
      { label: "Canada", href: "/study-abroad/study-abroad-canada" },
<<<<<<< HEAD
      { label: "Australia", href: "/study-abroad/australia" },
      { label: "Germany", href: "/study-abroad/Germany" },
      { label: "Spain", href: "/study-abroad/spain" },
      { label: "India", href: "/study-abroad/india" },
      { label: "Switzerland", href: "/study-abroad/study-in-switzerland" },
      { label: "Malaysia", href: "/malaysia" },
      { label: "New Zealand", href: "/newzealand" },
      { label: "Singapore", href: "/singapore" },
      { label: "France", href: "/france" },
      { label: "Italy", href: "/study-abroad/italy" },
      { label: "Dubai", href: "/study-abroad/dubai" },
      { label: "Ireland", href: "/study-abroad/ireland" },
      { label: "Netherlands", href: "/study-abroad/netherlands" },
=======
      { label: "Australia", href: "/study-abroad/Study-Australia" },
      { label: "Spain", href: "/study-abroad/spain" },
      { label: "India", href: "/study-abroad/India" },
      { label: "Malaysia", href: "/study-abroad/study_in_malaysia" },
      { label: "New Zealand", href: "/study-abroad/NewZealand" },
      { label: "Singapore", href: "/study-abroad/study-abroad-singapore" },
      { label: "Netherlands", href: "/study-abroad/netherlands" },
      { label: "Italy", href: "/study-abroad/italy" },
      { label: "Switzerland", href: "/study-abroad/study-in-switzerland" },
      { label: "Germany", href: "/study-abroad/Germany" },
      { label: "Dubai", href: "/study-abroad/dubai" },
      { label: "Ireland", href: "/study-abroad/ireland" },
      { label: "France", href: "/study-abroad/study-in-france" },
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
      { label: "Mauritius", href: "/study-abroad/study-mauritius" },
      { label: "International", href: "/study-abroad/study-international" },
      { label: "Study Abroad", href: "/study-abroad/abroad" },
    ],
  },
  {
    label: "Student Services",
    dropdown: [
<<<<<<< HEAD
      { label: "Student Services", href: "/student-services" },
      {
        label: "Test Preparations",
        dropdown: [
          { label: "All Tests", href: "/Test-Prepataions/All-Tests" },
          { label: "TOEFL", href: "/toefl" },
          { label: "IELTS", href: "/study-abroad/test-preparation/ielts" },
          { label: "GMAT", href: "/gmat" },
          { label: "GRE", href: "/gre" },
          { label: "CAEL", href: "/test-preparation-cael" },
          { label: "SAT", href: "/study-abroad/study-abroad-sat" },
          { label: "CELPIP", href: "/Celpip" },
          { label: "PTE", href: "/PTE" },
          { label: "ACT", href: "/ACT-Preparation" },
          { label: "DUOLINGO", href: "/duolingo" },
        ],
      },
      { label: "Career Counseling", href: "/career-counseling" },
      { label: "Admission Guidance", href: "/admission-guidence" },
      { label: "Financial Assistance", href: "/financial-assistance" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Travel & Forex Assistance", href: "/travel-forex" },
      { label: "Visa Assistance", href: "/Visa-assistance" },
=======
      {
        label: "Test Preparations",
        dropdown: [

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
               { label: 'UK', href: "/study-abroad/study-abroad-uk" },
                { label: 'USA', href: 'study-abroad/usa' },
              { label: 'Canada', href: "/study-abroad/study-abroad-canada" },
                
=======
           { label: 'UK', href: "/study-abroad/study-abroad-uk" },
            { label: 'USA', href: '/study-abroad/usa' },
              { label: 'Canada', href: "/study-abroad/study-abroad-canada" },
               
>>>>>>> changes_ci
           
            { label: 'Spain', href: '/study-abroad/spain' },
            
=======


          { label: "All Tests", href: "/tests" },
          { label: "TOEFL", href: "/toefl" },
          { label: "IELTS", href: "/ielts" },
          { label: "GMAT", href: "/gmat" },
          { label: "GRE", href: "/gre" },
          { label: "SAT", href: "/sat" },
          { label: "CAEL", href: "/cael" },
          { label: "ACT", href: "/act" },
          { label: "PTE", href: "/pte" },
          { label: "DUOLINGO", href: "/duolingo" },


            { label: 'UK', href: "/study-abroad/study-abroad-uk" },
            { label: 'USA', href: '/study-abroad/usa' },
            { label: 'Canada', href: "/study-abroad/study-abroad-canada" },
            { label: 'Spain', href: '/study-abroad/spain' },

            { label: 'India', href: '/study-abroad/India' },
            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },
            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },

            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },

            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
            { label: 'France', href: '/study-abroad/study-in-france' },
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },
            { label: 'Ireland', href: '/study-abroad/ireland' },

>>>>>>> ba634861147d2a351b40c5ab7e12f6bf5e189731

            { label: 'Spain', href: '/study-abroad/spain' },
            { label: 'India', href: '/study-abroad/India' },

<<<<<<< HEAD
          
<<<<<<< HEAD
            
            


           
            { label: 'Malaysia', href: 'study-abroad/study_in_malaysia' },
            { label: 'Australia', href: '/study-abroad/Study-Australia' },
            
=======
            { label: 'Australia', href: '/study-abroad/Study-Australia' },
         
>>>>>>> changes_ci

           
            
          

            
=======
=======




            { label: 'UK', href: "/study-abroad/study-abroad-uk" },
            { label: 'USA', href: 'study-abroad/usa' },
            { label: 'Canada', href: "/study-abroad/study-abroad-canada" },
            { label: 'Australia', href: "/study-abroad/australia" },
            { label: 'Spain', href: '/study-abroad/spain' },
            { label: 'India', href: '/study-abroad/India' },

>>>>>>> cost-of-studying-usa
            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },
            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
            { label: 'France', href: '/study-abroad/study-in-france' },
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },
            { label: 'Ireland', href: '/study-abroad/ireland' },
            { label: 'Netherlands', href: '/study-abroad/netherlands' },
            { label: 'Italy', href: '/study-abroad/italy' },
            { label: 'Switzerland', href: '/study-abroad/study-in-switzerland' },
            { label: 'Germany', href: '/study-abroad/Germany' },
            { label: 'Dubai', href: '/study-abroad/dubai' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad' },
            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },

            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },
            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
            { label: 'France', href: '/study-abroad/study-in-france' },
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },
            { label: 'Ireland', href: '/study-abroad/ireland' },

               { label: 'UK', href: "/study-abroad/study-abroad-uk" },
                { label: 'USA', href: 'study-abroad/usa' },
              { label: 'Canada', href: "/study-abroad/study-abroad-canada" },
            { label: 'Spain', href: '/study-abroad/spain' },

            { label: 'India', href: '/study-abroad/India' },
            { label: 'Australia', href: '/study-abroad/Study-Australia' },
            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },
            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
                       { label: 'France', href: '/study-abroad/study-in-france' },
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },
            { label: 'Ireland', href: '/study-abroad/ireland' },  
            { label: 'Italy', href: '/study-abroad/italy' },
            { label: 'Switzerland', href: '/study-abroad/study-in-switzerland' },
            { label: 'Germany', href: '/study-abroad/Germany' },             
            { label: 'Dubai', href: '/study-abroad/dubai' },
            { label: 'Netherlands', href: '/study-abroad/netherlands' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad'},
            { label: 'Itely', href: '/study-abroad/itely' },

            
            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },


           
<<<<<<< HEAD
=======

            

            { label: 'India', href: '/study-abroad/India' },

            
           
            
            { label: 'Malaysia', href: '/study-abroad/study_in_malaysia' },


           
>>>>>>> cost-of-studying-usa
          
          
            
            
           

           
            
          

         

            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
          

            
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },
<<<<<<< HEAD
            { label: 'Italy', href: '/study-abroad/italy' },
            { label: 'Germany', href: '/study-abroad/Germany' },
>>>>>>> optimizing/ansu

            { label: 'New Zealand', href: '/study-abroad/NewZealand' },
<<<<<<< HEAD
          

            
            { label: 'Singapore', href: '/study-abroad/study-abroad-singapore' },



<<<<<<< HEAD
           

     

           
    
=======
>>>>>>> ba634861147d2a351b40c5ab7e12f6bf5e189731

            { label: 'Netherlands', href: '/study-abroad/netherlands' },
=======
         

            
>>>>>>> changes_ci
            { label: 'Italy', href: '/study-abroad/italy' },


            { label: 'Switzerland', href: '/study-abroad/study-in-switzerland' },
<<<<<<< HEAD


            { label: 'Germany', href: '/study-abroad/Germany' },
<<<<<<< HEAD
=======



           


            

            


            { label: 'Netherlands', href: '/study-abroad/netherlands' },
            { label: 'Italy', href: '/study-abroad/italy' },
            { label: 'Germany', href: '/study-abroad/Germany' },

            { label: 'Switzerland', href: '/study-abroad/Switzerland' },
            { label: 'Dubai', href: '/study-abroad/dubai' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad'},
            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },

>>>>>>> cost-of-studying-usa
             

            

            
            
            
         
<<<<<<< HEAD
=======
      
>>>>>>> changes_ci
=======
>>>>>>> cost-of-studying-usa
            { label: 'Dubai', href: '/study-abroad/dubai' },

            { label: 'Ireland', href: '/study-abroad/ireland' },
             { label: 'France', href: '/study-abroad/france' },
            { label: 'Netherlands', href: '/study-abroad/netherlands' },

<<<<<<< HEAD
<<<<<<< HEAD
            


           

            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad'},

=======
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad'},

          
            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },
            { label: 'International', href: '/international' },
>>>>>>> changes_ci
            

            
           
=======
            { label: 'Germany', href: '/study-abroad/Germany' },
            { label: 'Dubai', href: '/study-abroad/dubai' },

            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad' },
          ]

            { label: 'Netherlands', href: '/study-abroad/netherlands' },
            { label: 'Mauritius', href: '/study-abroad/study-mauritius' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad' },
>>>>>>> ba634861147d2a351b40c5ab7e12f6bf5e189731
=======
            


      

             { label: 'Mauritius', href: '/study-abroad/study-mauritius' },
            { label: 'International', href: '/study-abroad/study-international' },
            { label: 'Study Abroad', href: '/study-abroad/abroad'},

            

           
          




>>>>>>> cost-of-studying-usa
        ]

    },
    {
        label: 'Student Services',
        dropdown: [
            { label: 'Student Services', href: '/student-services' },
            {
                label: 'Test Preparations',
                dropdown: [
                    { label: 'All Tests', href: '/Test-Prepataions/All-Tests' },
                    { label: 'TOEFL', href: '/toefl' },
<<<<<<< HEAD
                    { label: 'IELTS', href: '/ielts' },
                    { label: 'GMAT', href: '/gmat' },
                    { label: 'GRE', href: '/gre' },

                    { label: 'SAT', href: '/sat' },
                    { label: 'CAEL', href: '/test-preparation-cael' },

                    { label: 'SAT', href: '/study-abroad/study-abroad-sat' },
                    { label: 'CAEL', href: '/cael' },

                    { label: 'CELPIP', href: '/Celpip' },




                    { label: 'ACT', href: '/act' },
                    { label: 'PTE', href: '/PTE' },

                    { label: 'ACT', href: '/ACT-Preparation' },
                    { label: 'PTE', href: '/pte' },
<<<<<<< HEAD
=======
                    { label: 'IELTS', href: '/study-abroad/test-preparation/ielts' },

                    { label: 'GMAT', href: '/gmat' },
                    { label: 'GRE', href: '/gre' },
                    { label: 'CAEL', href: '/test-preparation-cael' },
                    { label: 'SAT', href: '/study-abroad/study-abroad-sat' },
                    { label: 'CAEL', href: '/cael' },
                    { label: 'CELPIP', href: '/Celpip' },

                    { label: 'GMAT', href: '/Gmat' },
                    { label: 'GRE', href: '/GRE-Preparation' },
                    { label: 'CAEL', href: '/test-preparation-cael' },
                    { label: 'SAT', href: '/study-abroad/study-abroad-sat' },
                    { label: 'CELPIP', href: '/Celpip' },
                    { label: 'PTE', href: '/PTE' },

                    { label: 'ACT', href: '/ACT-Preparation' },
>>>>>>> ba634861147d2a351b40c5ab7e12f6bf5e189731
=======

>>>>>>> cost-of-studying-usa
                    { label: 'DUOLINGO', href: '/duolingo' },
                ],
            },
            { label: 'Career Counseling', href: '/career-counseling' },
            { label: 'Admission Guidance', href: '/admission-guidence' },
            { label: 'Financial Assistance', href: '/financial-assistance' },
            { label: 'Scholarships', href: '/study-abroad/scholarship' },
            { label: 'Travel & Forex Assistance', href: '/travel-forex' },
            { label: 'Visa Assistance', href: '/visa-assistance' }
<<<<<<< HEAD

        ],
      },
      { label: "Career Counseling", href: "/career-counseling" },
      { label: "Admission Guidance", href: "/admission-guidance" },
      { label: "Financial Assistance", href: "/financial-assistance" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Travel & Forex Assistance", href: "/travel-forex" },
      { label: "Visa Assistance", href: "/visa-assistance" },
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
    ],
  },
  {
    label: "What We Do",
    dropdown: [
<<<<<<< HEAD
      { label: "About Us", href: "/AboutUs" },
      { label: "University Visits", href: "/university-visits" },
      { label: "What We Do", href: "/What-we-do" },
      { label: "Work With Us", href: "/work-with-us" },
      { label: "Partnered Universities", href: "/study-abroad/partnered-universities" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resource" },
=======
      { label: "About Us", href: "/about" },
      { label: "University Visits", href: "/university-visits" },
      { label: "Work With Us", href: "/work-with-us" },
      { label: "Partnered Universities", href: "/partnered-universities" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
=======
        ],
    },
    {
        label: 'What We Do',
        dropdown: [
            { label: 'About Us', href: '/about' },
            { label: 'University Visits', href: '/what-we-do/university-visits' },
            { label: 'Work With Us', href: '/work-with-us' },
            { label: 'Partnered Universities', href: '/study-abroad/partnered-universities' },
        ]
    },
    { label: 'Events', href: '/events' },
    { label: 'Resources', href: '/resource' }
>>>>>>> cost-of-studying-usa
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
];

interface DropdownMenuProps {
  items: any[];
  isMobile?: boolean;
  closeMenu?: () => void;
  level?: number;
  isVisible?: boolean;
<<<<<<< HEAD
=======
  isStudyAbroad?: boolean;
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
}

const DropdownMenu = ({
  items,
  isMobile,
  closeMenu,
  level = 0,
  isVisible = true,
<<<<<<< HEAD
=======
  isStudyAbroad = false,
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
}: DropdownMenuProps) => {
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({});
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (index: number) => {
    if (!isMobile) {
<<<<<<< HEAD
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      setHoveredItem(index);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      hoverTimeoutRef.current = setTimeout(() => setHoveredItem(null), 100);
    }
  };

  const toggleItem = (index: number) => {
    if (isMobile) {
      setOpenItems((prev) => ({ ...prev, [index]: !prev[index] }));
    }
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  if (isMobile) {
    return (
      <div className={`${level === 0 ? "space-y-1" : "ml-4 mt-1 space-y-1"}`}>
        {items.map((item, idx) => {
          const hasDropdown = Array.isArray(item.dropdown);
          const isOpen = openItems[idx];
=======
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      setHoveredItem(index);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredItem(null);
      }, HOVER_DELAY);
    }
  };

  const toggleItem = (index: number) => {
    if (isMobile) {
      setOpenItems((prev) => ({
        ...prev,
        [index]: !prev[index],
      }));
    }
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  if (isMobile) {
    return (
      <div className={`space-y-1 ${level > 0 ? "ml-4 mt-1" : ""}`}>
        {items.map((item, idx) => {
          const hasDropdown = Array.isArray(item.dropdown);
          const isOpen = openItems[idx];

>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
          return (
            <div key={idx}>
              {hasDropdown ? (
                <>
                  <button
                    onClick={() => toggleItem(idx)}
                    className="flex justify-between items-center w-full px-3 py-2 text-left text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    <ChevronDown
<<<<<<< HEAD
                      className={`text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      size={14}
                    />
                  </button>
                  {isOpen && (
                    <DropdownMenu
                      items={item.dropdown}
                      isMobile
                      closeMenu={closeMenu}
                      level={level + 1}
                    />
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
=======
                      className={`text-gray-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      size={14}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? (isStudyAbroad ? "max-h-[50vh] opacity-100 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-gray-100" : "max-h-[80vh] opacity-100") : "max-h-0 opacity-0"
                    }`}
                  >
                    <DropdownMenu
                      items={item.dropdown}
                      isMobile={isMobile}
                      closeMenu={closeMenu}
                      level={level + 1}
                      isStudyAbroad={item.label === "Study Abroad"}
                    />
                  </div>
                </>
              ) : (
                <Link
                  href={item.href || "#"}
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
                  onClick={closeMenu}
                  className="block px-3 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (!isVisible) return null;

  return (
    <div
<<<<<<< HEAD
      className={`absolute ${
        level === 0 ? "left-0 top-full mt-2" : "left-full top-0 ml-2"
      } min-w-[220px] bg-white border border-gray-200 rounded-lg shadow-xl z-[${1000 + level * 10}]`}
      onMouseEnter={() => hoverTimeoutRef.current && clearTimeout(hoverTimeoutRef.current)}
      onMouseLeave={handleMouseLeave}
    >
      {items.map((item, idx) => {
        const hasDropdown = Array.isArray(item.dropdown);
        const isHovered = hoveredItem === idx;
        return (
          <div key={idx} className="relative" onMouseEnter={() => handleMouseEnter(idx)}>
            {hasDropdown ? (
              <>
                <div className="flex justify-between items-center px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 cursor-pointer">
                  <span className="text-sm">{item.label}</span>
                  <ChevronRight size={14} className="text-gray-400" />
                </div>
                {isHovered && (
                  <DropdownMenu
                    items={item.dropdown}
                    isMobile={false}
                    closeMenu={closeMenu}
                    level={level + 1}
                    isVisible
                  />
                )}
              </>
            ) : (
              <Link
                href={item.href}
                onClick={closeMenu}
                className="block px-4 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
=======
      className={`
        absolute ${level === 0 ? "left-0 top-full mt-2" : "left-full top-0 ml-2"}
        ${isStudyAbroad ? "w-[280px] h-[550px] overflow-y-auto" : "min-w-[240px]"}
        bg-white/95 border border-white/20 rounded-xl shadow-2xl
        opacity-100 visible transition-all duration-300 ease-out
        ${isStudyAbroad ? "scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-gray-100" : ""}
      `}
      style={{ zIndex: 1000 + level * 10 }}
      onMouseEnter={() => {
        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
        }
      }}
      onMouseLeave={handleMouseLeave}
    >
      <div className={isStudyAbroad ? "flex flex-col space-y-1 p-2" : "relative p-1"}>
        {items.map((item, idx) => {
          const hasDropdown = Array.isArray(item.dropdown);
          const isHovered = hoveredItem === idx;

          return (
            <div
              key={idx}
              className="relative"
              onMouseEnter={() => handleMouseEnter(idx)}
            >
              {hasDropdown ? (
                <>
                  <div className="flex justify-between items-center px-3 py-1.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50 cursor-pointer transition-all duration-300 rounded-lg mx-1 whitespace-nowrap">
                    <span className="text-sm font-medium">{item.label}</span>
                    <ChevronRight className="text-gray-400 ml-2 flex-shrink-0" size={14} />
                  </div>
                  {isHovered && (
                    <DropdownMenu
                      items={item.dropdown}
                      isMobile={false}
                      closeMenu={closeMenu}
                      level={level + 1}
                      isVisible={true}
                      isStudyAbroad={item.label === "Study Abroad"}
                    />
                  )}
                </>
              ) : (
                <Link
                  href={item.href || "#"}
                  onClick={closeMenu}
                  className="block px-3 py-1.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 rounded-lg mx-1 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
    </div>
  );
};

<<<<<<< HEAD
const NavigationItem = ({ item, closeMenu }: { item: any; closeMenu?: () => void }) => {
=======
const NavigationItem = ({
  item,
  closeMenu,
}: {
  item: any;
  closeMenu?: () => void;
}) => {
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
<<<<<<< HEAD
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
=======
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
<<<<<<< HEAD
    hoverTimeoutRef.current = setTimeout(() => setIsHovered(false), 100);
=======
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, HOVER_DELAY);
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
  };

  useEffect(() => {
    return () => {
<<<<<<< HEAD
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  return (
    <div
      className="relative h-full flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300">
        {item.label}
        {item.dropdown && (
          <ChevronDown
            className={`ml-2 transition-transform duration-300 ${isHovered ? "rotate-180" : ""}`}
            size={14}
          />
        )}
      </button>
      {item.dropdown && isHovered && (
        <DropdownMenu
          items={item.dropdown}
          closeMenu={closeMenu}
          isVisible
        />
      )}
=======
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  if (item.dropdown) {
    return (
      <div
        className="relative h-full flex items-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 transform hover:scale-105">
          {item.icon && <item.icon className="mr-2" size={16} />}
          {item.label}
          <ChevronDown
            className={`ml-2 transition-transform duration-300 ${
              isHovered ? "rotate-180" : ""
            }`}
            size={14}
          />
        </button>
        {isHovered && (
          <DropdownMenu
            items={item.dropdown}
            closeMenu={closeMenu}
            isVisible={true}
            isStudyAbroad={item.label === "Study Abroad"}
          />
        )}
      </div>
    );
  }

  if (item.isButton) {
    return (
      <Link
        href={item.href || "#"}
        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        {item.icon && <item.icon className="mr-2" size={16} />}
        {item.label}
      </Link>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      className="flex items-center px-4 py-2 text-sm font-medium text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 transform hover:scale-105"
    >
      {item.icon && <item.icon className="mr-2" size={16} />}
      {item.label}
    </Link>
  );
};

const MobileNavigationItem = ({
  item,
  closeMenu,
}: {
  item: any;
  closeMenu?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  if (item.dropdown) {
    return (
      <div className="border-b border-gray-100/50 last:border-0 pb-1 last:pb-0">
        <button
          onClick={toggleDropdown}
          className="flex justify-between items-center w-full px-3 py-2 text-left text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
        >
          <span className="text-sm font-medium">{item.label}</span>
          <ChevronDown
            className={`text-gray-500 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
            size={14}
          />
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <DropdownMenu
            items={item.dropdown}
            isMobile
            closeMenu={closeMenu}
            isStudyAbroad={item.label === "Study Abroad"}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-gray-100/50 last:border-0 pb-1 last:pb-0">
      <Link
        href={item.href || "#"}
        onClick={closeMenu}
        className="flex items-center px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 text-sm"
      >
        <span className="font-medium">{item.label}</span>
      </Link>
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
    </div>
  );
};

<<<<<<< HEAD
export default function Navigation() {
=======
export default function NavigationSection() {
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
<<<<<<< HEAD
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleClickOutside = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
=======
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
    };
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

<<<<<<< HEAD
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className={`sticky top-0 z-50 w-full ${isScrolled ? "bg-white shadow" : "bg-white/90"}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <Link href="/">
          <img src={logoUrl} alt="Logo" className="h-8" />
        </Link>
        <div className="hidden lg:flex space-x-4">
          {navItems.map((item, i) => (
            <NavigationItem key={i} item={item} />
          ))}
        </div>
        <button
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMobileMenuOpen && (
        <div ref={mobileMenuRef} className="lg:hidden px-4 pb-4">
          <DropdownMenu items={navItems} isMobile closeMenu={closeMobileMenu} />
=======
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  function closeMenu(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>): void {
    setIsMobileMenuOpen(false);
  }

  return (
    <nav
      className={`
        sticky top-0 z-50 w-full transition-all duration-500
        ${
          isScrolled
            ? "bg-white/90 shadow-xl border-b border-white/20"
            : "bg-white/80 border-b border-white/10"
        }
        before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent before:pointer-events-none
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              className="hover:opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              <img
                src={LOGO_URL || "/placeholder.svg"}
                alt="Logo"
                className="h-8 w-auto"
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center justify-center flex-1 px-4">
            <ul className="flex items-center space-x-2">
              {NAV_ITEMS.map((item, idx) => (
                <li key={idx} className="h-full flex items-center">
                  <NavigationItem item={item} closeMenu={closeMobileMenu} />
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            <Link
              href="/contact"
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 border border-blue-600/50 hover:border-blue-700 rounded-xl transition-all duration-300 hover:bg-blue-50 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <UserCircle className="mr-2" size={16} />
              Contact Us
            </Link>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden bg-white/95 border-t border-white/20 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
        >

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center flex-shrink-0">
                        <Link href="/study-abroad" className="hover:opacity-90 transition-all duration-300 transform hover:scale-105">
                            <img src={logoUrl || "/placeholder.svg"} alt="Logo" className="h-8 w-auto" />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center justify-center flex-1 px-4">
                        <ul className="flex items-center space-x-2">
                            {navItems.map((item, idx) => (
                                <li key={idx} className="h-full flex items-center">
                                    <NavigationItem item={item} closeMenu={closeMobileMenu} />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right side items (contact us) */}
                    <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
                        <Link
                            href="/contact"
                            className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 border border-blue-600/50 hover:border-blue-700 rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-blue-100/80 backdrop-blur-sm whitespace-nowrap shadow-lg hover:shadow-xl"
                        >
                            <UserCircle className="mr-2" size={16} />
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-blue-100/80 focus:outline-none transition-all duration-300 backdrop-blur-sm"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

          <div className="px-4 py-3 space-y-2">
            <div className="space-y-1">
              {NAV_ITEMS.map((item, idx) => (
                <MobileNavigationItem
                  key={idx}
                  item={item}
                  closeMenu={closeMobileMenu}
                />
              ))}

            </div>

            <div className="pt-2 border-t border-gray-200/50">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center px-3 py-2 border border-blue-600/50 text-blue-600 font-medium rounded-xl hover:bg-blue-50 transition-all duration-300 text-sm shadow-lg"
              >
                <UserCircle className="mr-3" size={16} />
                Contact Us
              </Link>
            </div>
          </div>
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
        </div>
      )}
    </nav>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 40ffeb7ee725b69cb107837922cbecf0aade181c
