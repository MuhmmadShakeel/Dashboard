import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import AddUser from "./AddUser";
import { useLanguage } from "../LanguageContext"; // ✅ fixed import

function User() {
  const { language } = useLanguage(); // get current language

  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-out",
      once: false,
    });
  }, []);

  // Convert numbers to Arabic numerals
  const toArabicNumbers = (num) => {
    if (language !== "ar") return num;
    const arabicDigits = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
    return num.toString().replace(/\d/g, (d) => arabicDigits[d]);
  };

  // Icons
  const icons = [
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(99, 102, 241)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(16, 185, 129)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <line x1="19" x2="19" y1="8" y2="14"></line>
      <line x1="22" x2="16" y1="11" y2="11"></line>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(245, 158, 11)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <polyline points="16 11 18 13 22 9"></polyline>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(239, 68, 68)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <line x1="17" x2="22" y1="8" y2="13"></line>
      <line x1="22" x2="17" y1="8" y2="13"></line>
    </svg>
  ];

  const cards = [
    { title: language === "ar" ? "إجمالي المستخدمين" : "Total User", amount: "20" },
    { title: language === "ar" ? "المستخدمون الجدد اليوم" : "New User Today", amount: "0" },
    { title: language === "ar" ? "المستخدمون النشطون" : "Active User", amount: "11" },
    { title: language === "ar" ? "معدل الانسحاب" : "Churn Rate", amount: "45.0%" },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 px-3 sm:px-4 md:px-6 py-6 md:py-10 lg:ml-60 justify-content-center">
      {/* Mobile Nav */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center d-flex justify-content-center align-items-center">
          {language === "ar" ? "المستخدمون" : "User"}
        </div>
      </nav>

      {/* Desktop Nav */}
      <nav className="hidden lg:block w-full z-40 border-b border-blue-400 mb-8 absolute top-0 py-3 left-57">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
          {language === "ar" ? "المستخدمون" : "User"}
        </div>
      </nav>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-18 sm:gap-6 w-full">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between shadow-lg bg-white h-[100px] sm:h-[120px] w-full sm:max-w-[250px] ease-in-out cursor-pointer hover:-translate-y-1 hover:transition-all duration-500 hover:shadow-2xl"
          >
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm sm:text-base">
                {card.title}
              </span>
            </div>
            <div className="text-[#1447E6] font-semibold text-xl sm:text-2xl md:text-3xl leading-tight">
              {toArabicNumbers(card.amount)}
            </div>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <div className="w-full px-2 sm:px-4 md:px-8 mt-8 lg:ml-[-60px]">
        <AddUser />
      </div>
    </div>
  );
}

export default User;
