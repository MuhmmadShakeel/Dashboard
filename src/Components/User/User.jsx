import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../App.css";
import AddUser from "./AddUser";

function User() {
  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-out",
      once: false,
    });
  }, []);

  // Icons
  const icons = [
    // Total User
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(99, 102, 241)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>,

    // New User Today
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(16, 185, 129)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <line x1="19" x2="19" y1="8" y2="14"></line>
      <line x1="22" x2="16" y1="11" y2="11"></line>
    </svg>,

    // Active User
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
      viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="mr-2" style={{ color: "rgb(245, 158, 11)" }}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <polyline points="16 11 18 13 22 9"></polyline>
    </svg>,

    // Churn Rate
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
    { title: "Total User", amount: "20" },
    { title: "New User Today", amount: "0" },
    { title: "Active User", amount: "11" },
    { title: "Churn Rate", amount: "45.0%" },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 px-3 sm:px-4 md:px-6 py-6 md:py-10 lg:ml-60  justify-content-center">
      {/* Top Navigation */}
           <nav className="lg:hidden relative top-10 left-0 right-0 z-50 
            bg-white border-b border-blue-400 py-3 shadow-sm">
            <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center d-flex justify-content-center align-items-center">
              User
            </div>
          </nav>

      {/* Desktop Nav (aligned with sidebar layout) */}
      <nav className="hidden lg:block w-full  z-40 border-b border-blue-400  mb-8 absolute top-0
            py-3 left-57">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">User</div>
      </nav>
      {/* Cards Container */}
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-18 sm:gap-6 w-full">
  {cards.map((card, index) => (
     <div
          key={index}
          data-aos="fade-up"
          className="border border-[#155DFC] rounded-2xl p-4 flex flex-col justify-between
            shadow-lg bg-white h-[100px] sm:h-[120px] w-full sm:max-w-[250px]
            ease-in-out cursor-pointer
            hover:-translate-y-1 hover:transition-all duration-500 hover:shadow-2xl"
        >
            {/* Icon + Title */}
            <div className="flex items-center space-x-2">
              {icons[index]}
              <span className="text-[#2367FC] font-medium text-sm sm:text-base">
                {card.title}
              </span>
            </div>

            {/* Big Number */}
            <div className="text-[#1447E6] font-semibold text-xl sm:text-2xl md:text-3xl leading-tight">
              {card.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Users Table */}
<div
  className="
    w-full px-2 sm:px-4 md:px-8 mt-8 
      // only on laptop/desktop
  "
>
  <AddUser />
</div>

    </div>
  );
}

export default User;
