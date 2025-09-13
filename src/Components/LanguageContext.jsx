// src/Components/LanguageContext.js
import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    dashboard: "Dashboard",
    overview: "Overview",
    cars: "Cars",
    users: "Users",
    sales: "Sales",
    orders: "Orders",
    blogs: "Blogs",
    toggle: "العربية",

    // ✅ Overview
    overviewPage: {
      nav: "Overview",
      cards: [
        { title: "Total Sales", amount: "$12,345" },
        { title: "Total Users", amount: "20" },
        { title: "New Services", amount: "5" },
        { title: "Total Orders", amount: "17" },
      ],
    },
  },
  ar: {
    dashboard: "لوحة التحكم",
    overview: "نظرة عامة",
    cars: "سيارات",
    users: "المستخدمون",
    sales: "المبيعات",
    orders: "الطلبات",
    blogs: "المدونات",
    toggle: "English",

    // ✅ Overview
    overviewPage: {
      nav: "نظرة عامة",
      cards: [
        { title: "إجمالي المبيعات", amount: "١٢,٣٤٥ دولار" },
        { title: "إجمالي المستخدمين", amount: "٢٠" },
        { title: "الخدمات الجديدة", amount: "٥" },
        { title: "إجمالي الطلبات", amount: "١٧" },
      ],
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key) => {
    const keys = key.split(".");
    return keys.reduce(
      (obj, k) => (obj && obj[k] !== undefined ? obj[k] : null),
      translations[language]
    );
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
