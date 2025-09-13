import React, { useEffect, useRef, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useLanguage } from "../LanguageContext"; // ✅ updated path

// Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Chart1 = () => {
  const { language } = useLanguage();
  const chartRef = useRef(null);
  const [barThickness, setBarThickness] = useState(250);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setBarThickness(80);
      else if (window.innerWidth < 1024) setBarThickness(150);
      else setBarThickness(250);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Translations
  const translations = {
    en: {
      title: "Sales by Platform",
      labels: ["Website", "Mobile App"],
      tooltipPrefix: "$",
      ySuffix: "k",
    },
    ar: {
      title: "المبيعات حسب المنصة",
      labels: ["الموقع الإلكتروني", "تطبيق الجوال"],
      tooltipPrefix: "$",
      ySuffix: "ألف",
    },
  };

  const t = translations[language] || translations.en;

  const numberInArabic = (num) => {
    const arabicDigits = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
    return num.toString().split("").map(d => arabicDigits[d] ?? d).join("");
  };

  const data = {
    labels: t.labels,
    datasets: [
      {
        label: t.title,
        data: [45000, 30000],
        backgroundColor: ["#8B5CF6", "#6366F1"],
        borderWidth: 0,
        barThickness: barThickness,
        maxBarThickness: 250,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            if (language === "ar") {
              return `${t.tooltipPrefix}${numberInArabic(value / 1000)} ${t.ySuffix}`;
            }
            return `${t.tooltipPrefix}${(value / 1000).toFixed(0)}${t.ySuffix}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#6B7280",
          font: { size: 14, weight: "bold" },
        },
      },
      y: {
        beginAtZero: true,
        max: 50000,
        ticks: {
          stepSize: 10000,
          color: "#6B7280",
          font: { size: 12 },
          callback: (value) => {
            if (language === "ar") {
              return `$${numberInArabic(value / 1000)} ${t.ySuffix}`;
            }
            return `$${(value / 1000).toFixed(0)}${t.ySuffix}`;
          },
        },
        grid: { color: "#E5E7EB", drawBorder: false },
      },
    },
  };

  return (
    <div className={`bg-white shadow-lg rounded-2xl p-4 sm:p-6 w-full h-[400px] border border-blue-600 ${language === "ar" ? "rtl text-right" : "ltr text-left"}`}>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">{t.title}</h2>
      <div className="w-full h-full">
        <Bar ref={chartRef} data={data} options={options} />
      </div>
    </div>
  );
};

export default Chart1;
