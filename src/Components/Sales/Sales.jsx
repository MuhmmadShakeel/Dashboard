import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import Sales0 from "./Sales0";
import Sales1 from "./Sales1";
import Sales2 from "./Sales2";
import { useLanguage } from "../LanguageContext";

function Sales() {
  const { language } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-out",
      once: false,
    });
  }, []);

  // SVGs for cards
  const icons = [
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-indigo-500">
      <line x1="12" x2="12" y1="2" y2="22"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-green-500">
      <circle cx="8" cy="21" r="1"></circle>
      <circle cx="19" cy="21" r="1"></circle>
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-yellow-500">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
      <polyline points="16 7 22 7 22 13"></polyline>
    </svg>,
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2 text-red-500">
      <rect width="20" height="14" x="2" y="5" rx="2"></rect>
      <line x1="2" x2="22" y1="10" y2="10"></line>
    </svg>
  ];

  // Cards with raw numbers
  const cards = [
    { title: language === "ar" ? "إجمالي الإيرادات" : "Total Revenue", value: 1234567, type: "money" },
    { title: language === "ar" ? "متوسط قيمة الطلب" : "Avg. Order Value", value: 78.9, type: "money" },
    { title: language === "ar" ? "معدل التحويل" : "Conversion Rate", value: 3.45, type: "percent" },
    { title: language === "ar" ? "نمو المبيعات" : "Sales Growth", value: 12.3, type: "percent" },
  ];

  // Format numbers dynamically
  const formatValue = (num, type) => {
    if (language === "ar") {
      if (type === "money") return num.toLocaleString("ar-EG") + " $";
      if (type === "percent") return num.toLocaleString("ar-EG") + " ٪";
    } else {
      if (type === "money") return "$" + num.toLocaleString("en-US");
      if (type === "percent") return num.toLocaleString("en-US") + "%";
    }
    return num;
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4">
      {/* Top Navigation */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center">
          {language === "ar" ? "توزيع المبيعات" : "Sales Distribution"}
        </div>
      </nav>

      {/* Desktop Nav */}
      <nav className="hidden lg:block w-full border-b border-blue-400 absolute top-0 py-3 left-57 shadow-sm bg-white rounded-xl">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
          {language === "ar" ? "توزيع المبيعات" : "Sales Distribution"}
        </div>
      </nav>

      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between shadow-lg bg-white cursor-pointer transition-all duration-500 ease-out transform hover:-translate-y-1 active:-translate-y-4"
          >
            {/* Icon + Title */}
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm">
                {card.title}
              </span>
            </div>
            <div className="text-[#1447E6] font-semibold text-2xl sm:text-3xl leading-tight">
              {formatValue(card.value, card.type)}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="mt-10 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-1 lg:ml-[-20px]">
        <Sales0 />
      </div>

      <div className="mt-10 flex flex-col lg:flex-row lg:ml-[-5px] lg:w-[970px]">
        {/* Sales1 */}
        <div className="flex-1 h-[500px] w-full">
          <Sales1 className="h-full w-full" />
        </div>

        {/* Sales2 */}
        <div className="flex-1 h-[500px] w-[300px]">
          <Sales2 className="h-full w-[300px]" />
        </div>
      </div>
    </div>
  );
}

export default Sales;
