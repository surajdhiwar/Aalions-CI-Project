"use client";

import { useState, useEffect } from "react";

const partneredCompanies = [
  { name: "Teleperformance", logo: "/teleperformance-logo.png", url: "https://www.teleperformance.com" },
  { name: "Concentrix Corporation", logo: "/concentrix-logo.png", url: "https://www.concentrix.com" },
  { name: "iEnergizer", logo: "/ienergizer-ltd.png", url: "https://www.ienergizer.com" },
  { name: "WNS", logo: "/wnslogo.png", url: "https://www.wns.com" },
  { name: "Infosys BPM", logo: "/Infosys_BPM.png", url: "https://www.infosysbpm.com" },
  { name: "Conneqt Business Solutions", logo: "/logo-conneqt-digitide.png", url: "https://www.conneqtcorp.com" },
  { name: "Startek", logo: "/Starteklogo.jpg", url: "https://www.startek.com" },
  { name: "Sutherland Global Services", logo: "/sutherland-logo.png", url: "https://www.sutherlandglobal.com" },
  { name: "HGS", logo: "/HGSlogo.jpg", url: "https://www.teamhgs.com" },
  { name: "Omega Healthcare", logo: "/Omega_Logo.jpg", url: "https://www.omegahms.com" },
  { name: "Firstsource Solutions", logo: "/Firstsource-Solutions.png", url: "https://www.firstsource.com" },
  { name: "R1 RCM", logo: "/R1_RCM_logo.png", url: "https://www.r1rcm.com" },
  { name: "Conduent", logo: "/Conduent_logo.png", url: "https://www.conduent.com" },
  { name: "Statestreet HCL Services", logo: "/StatestreetHCLServices.jpg", url: "https://www.statestreet.com" },
  { name: "Alldigi Tech", logo: "/alldigi-photography-logo.png", url: "https://alldigi.com" },
  { name: "Foundever", logo: "/Foundever-logo.png", url: "https://foundever.com" },
  { name: "Sagility", logo: "/Sagility_LOGO-Color.png", url: "https://www.sagilityhealth.com" },
  { name: "IntouchCX", logo: "/IntouchCX-logo.jpg", url: "https://www.intouchcx.com" },
  { name: "TaskUs", logo: "/TaskUs-logo.png", url: "https://www.taskus.com" },
  { name: "Globiva", logo: "/Globiva-Logo-1.png", url: "https://www.globiva.com" }
];

export default function PartneredCompanies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % partneredCompanies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-10 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold flex justify-center items-center gap-2 text-black mb-3">
          Partnered With Top Industry Leaders
        </h2>

        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {partneredCompanies.map((company, index) => (
                <div key={`${company.name}-${index}`} className="w-full flex-shrink-0 flex items-center justify-center p-8">
                  <div className="p-6">
                    <a href={company.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={company.logo || "/placeholder.svg"}
                        alt={`${company.name} logo`}
                        width={120}
                        height={60}
                        className="max-w-full h-auto opacity-70 hover:opacity-100"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center mt-6 space-x-2">
            {partneredCompanies.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:block overflow-hidden relative py-4">
          <div className="flex animate-scroll-partners whitespace-nowrap w-[300%]">
            {[...partneredCompanies, ...partneredCompanies, ...partneredCompanies].map((company, index) => (
              <div
                key={`partner-${company.name}-${index}`}
                className="inline-flex mx-8 items-center justify-center p-4 bg-white flex-shrink-0"
              >
                <a href={company.url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={company.logo || "/placeholder.svg"}
                    alt={`${company.name} logo`}
                    width={140}
                    height={80}
                    className="max-w-full h-auto duration-300 opacity-70 hover:opacity-100"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-partners {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-scroll-partners {
          animation: scroll-partners 80s linear infinite;
          display: flex;
        }
        @media (prefers-reduced-motion) {
          .animate-scroll-partners {
            animation: none;
            justify-content: center;
            flex-wrap: wrap;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
