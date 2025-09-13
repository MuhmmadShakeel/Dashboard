import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import Chart from "./Chart";
import Chart1 from "./chart1";
import Chart0 from "../Chart0";
import { useLanguage } from "../LanguageContext";

function Overview() {
  const { language, t } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  // ✅ Get data from context
  const overviewData = t("overviewPage");

  // ✅ Card Icons
  const icons = [
    <svg key="sales" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-indigo-500">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>,
    <svg key="users" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-violet-500">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>,
    <svg key="services" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-pink-500">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
      <path d="M3 6h18"></path>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>,
    <svg key="orders" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-emerald-500">
      <line x1="18" x2="18" y1="20" y2="10"></line>
      <line x1="12" x2="12" y1="20" y2="4"></line>
      <line x1="6" x2="6" y1="20" y2="14"></line>
    </svg>,
  ];

  return (
    <div className={`container ${language === "ur" ? "rtl" : "ltr"}`}>
      <div className="w-full min-h-screen bg-gray-50 px-3 sm:px-4 md:px-6 py-6 md:py-10 lg:ml-60 flex justify-content-center">

        <div className="w-full max-w-7xl mx-auto">

          {/* Mobile Nav */}
          <nav className="lg:hidden relative top-10 left-0 right-0 z-50 
            bg-white border-b border-blue-400 py-3 shadow-sm">
            <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center">
              {overviewData.nav}
            </div>
          </nav>

          {/* Desktop Nav */}
          <nav className="hidden lg:block w-full border-b border-blue-400 absolute top-0
            py-3 left-57 shadow-sm bg-white">
            <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
              {overviewData.nav}
            </div>
          </nav>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 sm:gap-6 w-full">
            {overviewData.cards.map((card, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between
                  shadow-lg bg-white h-[100px] sm:h-[120px] w-full sm:max-w-[250px]
                  ease-in-out cursor-pointer hover:-translate-y-1 hover:transition-all"
              >
                <div className={`flex items-center ${language === "ur" ? "flex-row-reverse space-x-reverse" : "space-x-2"}`}>
                  {icons[index]}
                  <span className="text-[#2367FC] font-medium text-xs sm:text-sm md:text-base">
                    {card.title}
                  </span>
                </div>
                <div className="text-[#1447E6] font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight">
                  {card.amount}
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 justify-items-center">
            <div className="w-full max-w-[670px] lg:h-[500px] transition-transform duration-500 ease-in-out hover:-translate-y-2">
              <Chart />
            </div>
            <div className="w-full max-w-[670px] lg:h-[500px] transition-transform duration-500 ease-in-out hover:-translate-y-2">
              <Chart0 />
            </div>
          </div>

          {/* Bottom Chart */}
          <div className="mt-10 flex justify-center">
            <div className="w-full max-w-[950px] transition-transform duration-500 ease-in-out hover:-translate-y-2">
              <Chart1 />
            </div>
          </div>

        </div>
      </div>

      {/* RTL/LTR fix */}
      <style>{`
        .rtl { direction: rtl; text-align: right; }
        .ltr { direction: ltr; text-align: left; }
      `}</style>
    </div>
  );
}

export default Overview;
