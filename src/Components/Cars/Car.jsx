import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AddCar from "./AddCar";            // inside Cars/
import Chart from "../Overview/Chart";    // Overview folder
import Chart0 from "../Chart0";           // Components folder
import { useLanguage } from "../LanguageContext"; // fixed path

function Car() {
  const { language } = useLanguage(); // get current language

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  // Convert numbers to Arabic numerals if language is Arabic
  const toArabicNumbers = (num) => {
    if (language !== "ar") return num;
    const arabicDigits = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
    return num.toString().replace(/\d/g, (d) => arabicDigits[d]);
  };

  // SVG Icons
  const icons = [
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 text-indigo-500">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
      <circle cx="7" cy="17" r="2"></circle>
      <path d="M9 17h6"></path>
      <circle cx="17" cy="17" r="2"></circle>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 text-green-500">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
      <polyline points="16 7 22 7 22 13"></polyline>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 text-yellow-500">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
      <path d="M12 9v4"></path>
      <path d="M12 17h.01"></path>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 text-red-500">
      <line x1="12" x2="12" y1="2" y2="22"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>
  ];

  const cards = [
    { title: language === "ar" ? "إجمالي السيارات" : "Total Cars", amount: toArabicNumbers(5) },
    { title: language === "ar" ? "الأكثر مبيعاً" : "Top Selling", amount: toArabicNumbers(0) },
    { title: language === "ar" ? "المخزون المنخفض" : "Low Stock", amount: toArabicNumbers(0) },
    { title: language === "ar" ? "إجمالي الإيرادات" : "Total Revenue", amount: language === "ar" ? `\$${toArabicNumbers(34000)}` : "$34,000" },
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4">
      
      {/* Mobile Nav */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 
            bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center d-flex justify-content-center align-items-center">
          {language === "ar" ? "السيارات" : "Car"}
        </div>
      </nav>

      {/* Desktop Nav */}
      <nav className="hidden lg:block w-full z-40 border-b border-blue-400 mb-8 absolute top-0 py-3 left-57">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
          {language === "ar" ? "السيارات" : "Cars"}
        </div>
      </nav>

      {/* Cards */}
      <div className="w-full max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 sm:gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between
              shadow-lg bg-white h-[100px] sm:h-[120px] w-full sm:max-w-[250px]
              ease-in-out cursor-pointer
              hover:-translate-y-1 hover:transition-all duration-500 hover:shadow-2xl"
          >
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm">
                {card.title}
              </span>
            </div>
            <div className="text-[#1447E6] font-semibold text-2xl sm:text-3xl md:text-4xl leading-tight">
              {card.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Add Car Section */}
      <div className="mt-10 mb-8 lg:ml-[-25px]">
        <AddCar />
      </div>

      {/* Charts Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[450px]">
          <Chart />
        </div>
        <div className="w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[450px]">
          <Chart0 />
        </div>
      </div>
    </div>
  );
}

export default Car;
