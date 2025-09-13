import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import AddOrder from "./AddOrder";
import { useLanguage } from "../LanguageContext"; // ✅ use global language context

function Order() {
  const { language } = useLanguage(); // ✅ get selected language

  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-out",
      once: false,
    });
  }, []);

  // Convert numbers to Arabic numerals
  const toArabicNumber = (num) =>
    num.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

  // Cards content in English & Arabic
  const cards = [
    {
      title: language === "ar" ? "إجمالي الطلبات" : "Total Order",
      amount: language === "ar" ? toArabicNumber(17) : "17",
    },
    {
      title: language === "ar" ? "الطلبات المعلقة" : "Pending Order",
      amount: language === "ar" ? toArabicNumber(14) : "14",
    },
    {
      title: language === "ar" ? "الطلبات المكتملة" : "Completed Orders",
      amount: language === "ar" ? toArabicNumber(2) : "2",
    },
    {
      title: language === "ar" ? "إجمالي الإيرادات" : "Total Revenue",
      amount: language === "ar" ? toArabicNumber(214017) : "214017",
    },
  ];

  // Icons
  const icons = [
    // Total Order
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-2"
      style={{ color: "rgb(99, 102, 241)" }}
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
      <path d="M3 6h18"></path>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>,

    // Pending
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-2"
      style={{ color: "rgb(245, 158, 11)" }}
    >
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>,

    // Completed
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-2"
      style={{ color: "rgb(16, 185, 129)" }}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>,

    // Revenue
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-2"
      style={{ color: "rgb(239, 68, 68)" }}
    >
      <line x1="12" x2="12" y1="2" y2="22"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>,
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4 overflow-x-hidden">
      {/* Mobile Nav */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center flex justify-center items-center">
          {language === "ar" ? "الطلبات" : "Order"}
        </div>
      </nav>

      {/* Desktop Nav */}
      <nav className="hidden lg:block w-full max-w-[1052px] border-b border-blue-400 absolute top-0 left-57 py-3 shadow-sm bg-white rounded-xl">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
          {language === "ar" ? "الطلبات" : "Order"}
        </div>
      </nav>

      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 sm:gap-6 w-full">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            className="border border-[#155DFC] w-full md:w-[220px] h-[105px] rounded-2xl p-4 flex flex-col justify-between shadow-lg bg-white cursor-pointer transition-all duration-500 ease-out transform hover:-translate-y-1 active:-translate-y-4"
          >
            {/* Icon + Title */}
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm">
                {card.title}
              </span>
            </div>
            <div className="text-[#1447E6] font-semibold text-4xl leading-tight">
              {card.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Orders Table */}
      <div className="mt-10 w-full">
        <AddOrder />
      </div>
    </div>
  );
}

export default Order;
