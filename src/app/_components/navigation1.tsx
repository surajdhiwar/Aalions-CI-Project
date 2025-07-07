"use client";

import Link from "next/link";
import {
  Home,
  BookOpen,
  Globe,
  Info,
  CalendarCheck,
  FileText,
  GraduationCap,
  UserCircle,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

const logoUrl = "/placeholder.svg?height=32&width=120";

const navItems = [
  {
    label: "Study Abroad",
    dropdown: [
      { label: "UK", href: "/study-abroad/study-abroad-uk" },
      { label: "USA", href: "/study-abroad/usa" },
      { label: "Canada", href: "/study-abroad/study-abroad-canada" },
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
      { label: "Mauritius", href: "/study-abroad/study-mauritius" },
      { label: "International", href: "/study-abroad/study-international" },
      { label: "Study Abroad", href: "/study-abroad/abroad" },
    ],
  },
  {
    label: "Student Services",
    dropdown: [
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
    ],
  },
  {
    label: "What We Do",
    dropdown: [
      { label: "About Us", href: "/AboutUs" },
      { label: "University Visits", href: "/university-visits" },
      { label: "What We Do", href: "/What-we-do" },
      { label: "Work With Us", href: "/work-with-us" },
      { label: "Partnered Universities", href: "/study-abroad/partnered-universities" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resource" },
];

interface DropdownMenuProps {
  items: any[];
  isMobile?: boolean;
  closeMenu?: () => void;
  level?: number;
  isVisible?: boolean;
}

const DropdownMenu = ({
  items,
  isMobile,
  closeMenu,
  level = 0,
  isVisible = true,
}: DropdownMenuProps) => {
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({});
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (index: number) => {
    if (!isMobile) {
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
    </div>
  );
};

const NavigationItem = ({ item, closeMenu }: { item: any; closeMenu?: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => setIsHovered(false), 100);
  };

  useEffect(() => {
    return () => {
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
    </div>
  );
};

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleClickOutside = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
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
        </div>
      )}
    </nav>
  );
}
