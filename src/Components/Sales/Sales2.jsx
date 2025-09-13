import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useLanguage } from "../LanguageContext"; // ✅ use language context

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Sales2() {
  const { language } = useLanguage();

  const salesLabels =
    language === "ar"
      ? ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const salesValues = [1000, 1200, 900, 1100, 1300, 1600, 1400];

  const salesData = {
    labels: salesLabels,
    datasets: [
      {
        label: language === "ar" ? "المبيعات" : "Sales",
        data: salesValues,
        backgroundColor: "#10B981",
        borderRadius: 6,
      },
    ],
  };

  const salesOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        displayColors: false,
        callbacks: {
          label: (ctx) =>
            language === "ar"
              ? `المبيعات: $${ctx.parsed.y}`
              : `Sales: $${ctx.parsed.y}`,
        },
        backgroundColor: "#000000",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        borderColor: "#10B981",
        borderWidth: 1,
        padding: 10,
        bodyFont: { size: 14, weight: "bold" },
      },
    },
    scales: {
      x: {
        grid: { color: "#000000", borderDash: [4, 4], drawBorder: false },
        ticks: { color: "#000000", font: { weight: "bold" } },
      },
      y: {
        beginAtZero: true,
        max: 1600,
        ticks: {
          stepSize: 400,
          color: "#000000",
          font: { weight: "bold" },
          callback: (value) =>
            language === "ar" ? `$${value} المبيعات` : `$${value} Sales`,
        },
        grid: { color: "#000000", borderDash: [4, 4], drawBorder: false },
      },
    },
  };

  return (
    <div className="border border-[#155DFC] rounded-2xl w-full max-w-[450px] p-4 bg-white shadow-lg">
      <h1 className="font-medium text-[19px] text-[#155DFC] mb-4 text-left">
        {language === "ar" ? "نظرة عامة على المبيعات الأسبوعية" : "Weekly Sales Overview"}
      </h1>
      <div className="h-[300px] sm:h-[400px]">
        <Bar data={salesData} options={salesOptions} />
      </div>
    </div>
  );
}

export default Sales2;
