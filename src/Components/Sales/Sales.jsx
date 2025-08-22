import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import Sales0 from "./Sales0";
import Sales1 from "./Sales1";
import Sales2 from "./Sales2";

function Sales() {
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

  const cards = [
    { title: "Total Revenue", amount: "$1,234,567" },
    { title: "Avg. Order Value", amount: "$78.90" },
    { title: "Conversion Rate", amount: "3.45%" },
    { title: "Sales Growth", amount: "12.3%" },
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4">
      {/* Top Navigation */}
   <nav className="lg:hidden relative top-10 left-0 right-0 z-50 
            bg-white border-b border-blue-400 py-3 shadow-sm">
            <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center d-flex justify-content-center align-items-center">
         Sales Distriution
            </div>
          </nav>


          {/* Desktop Nav */}
          <nav className="hidden lg:block w-full  border-b border-blue-400 absolute top-0
            py-3 left-57  shadow-sm bg-white rounded-xl">
            <div className="text-[#0000FF] font-semibold ml-5 text-2xl">Sales Distriution</div>
          </nav>

      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between
              shadow-lg bg-white cursor-pointer
              transition-all duration-500 ease-out transform
              hover:-translate-y-1 active:-translate-y-4"
          >
            {/* Icon + Title */}
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm">
                {card.title}
              </span>
            </div>
            <div className="text-[#1447E6] font-semibold text-2xl sm:text-3xl leading-tight">
              {card.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="mt-10 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-1">
        <Sales0 />
      </div>

      <div className="mt-10 flex flex-col lg:flex-row gap-6">
        <Sales1 className="flex-1" />
        <Sales2 className="flex-1" />
      </div>
    </div>
  );
}

export default Sales;
