import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { useLanguage } from "../LanguageContext"; // ✅ correct relative path

// Register chart.js components
ChartJS.register(Title, Tooltip, Legend, ArcElement);

function Sales1() {
  const { language } = useLanguage(); // ✅ get language state

  // Labels (English / Arabic)
  const labels =
    language === "ar"
      ? ["هوندا سيتي", "هوندا سيفيك", "برادو", "لامبورغيني", "بوجاتي"]
      : ["Honda City", "Honda Civic", "Prado", "Lamborghini", "Bugatti"];

  // Chart Data
  const carData = {
    labels,
    datasets: [
      {
        label: language === "ar" ? "توزيع السيارات" : "Car Distribution",
        data: [20, 20, 20, 20, 20],
        backgroundColor: [
          "#6366F1", // Blue
          "#8B5CF6", // Purple
          "#EC4899", // Pink
          "#10B981", // Green
          "#F59E0B", // Orange
        ],
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 10,
      },
    ],
  };

  // Chart Options
  const carOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: { top: 20, bottom: 20 },
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1500,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: {
        position: "bottom",
        align: "center",
        labels: {
          usePointStyle: true,
          pointStyle: "rect",
          boxWidth: 12,
          boxHeight: 12,
          padding: 15,
          font: {
            size: 13,
            weight: "bold",
            family: "'Inter', sans-serif",
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `${ctx.label}: ${ctx.raw}%`,
        },
      },
    },
    elements: {
      arc: {
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    },
  };

  return (
    <div
      className="border border-blue-600 rounded-2xl p-4 bg-white shadow-lg h-full w-[400px]"
      dir={language === "ar" ? "rtl" : "ltr"} // ✅ Right-to-left for Arabic
    >
      <h1 className="font-medium text-[19px] text-[#1447E6] mb-4 text-left">
        {language === "ar" ? "المبيعات حسب الفئة" : "Sales by Category"}
      </h1>
      <div style={{ height: "270px" }}>
        <Pie data={carData} options={carOptions} />
      </div>
    </div>
  );
}

export default Sales1;
