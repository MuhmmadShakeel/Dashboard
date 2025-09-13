import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { useLanguage } from "./LanguageContext"; // ✅ fixed import

// Register chart.js components
ChartJS.register(Title, Tooltip, Legend, ArcElement);

function Chart0() {
  const { language } = useLanguage(); // ✅ get current language

  // ✅ Translations
  const translations = {
    en: {
      title: "Cars Distribution",
      labels: ["Honda City", "Honda Civic", "Prado", "Lamborghini", "Bugatti"],
      tooltip: "%", // tooltip suffix
    },
    ar: {
      title: "توزيع السيارات",
      labels: ["هوندا سيتي", "هوندا سيفيك", "برادو", "لامبورغيني", "بوجاتي"],
      tooltip: "%", // Arabic % stays same
    },
  };

  const t = translations[language] || translations.en;

  // Chart Data
  const carData = {
    labels: t.labels, // ✅ translated labels
    datasets: [
      {
        label: t.title,
        data: [20, 20, 20, 20, 20],
        backgroundColor: ["#6366F1", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"],
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 10,
      },
    ],
  };

  // Custom plugin for legend spacing
  const legendPositionPlugin = {
    id: "legendPosition",
    beforeInit(chart) {
      const originalFit = chart.legend.fit;
      chart.legend.fit = function fit() {
        originalFit.bind(chart.legend)();
        this.height += 40;
      };
    },
  };

  // Chart Options
  const carOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 20, bottom: 20 } },
    animation: { animateRotate: true, animateScale: true, duration: 1500, easing: "easeOutQuart" },
    plugins: {
      legend: {
        position: "bottom",
        align: "center",
        labels: {
          color: (ctx) => ctx.chart.data.datasets[0].backgroundColor[ctx.index],
          usePointStyle: true,
          pointStyle: "rect",
          boxWidth: 12,
          boxHeight: 12,
          padding: 12,
          font: { size: 13, weight: "bold", family: "'Inter', sans-serif" },
          generateLabels: (chart) =>
            chart.data.labels.map((label, i) => ({
              text: label,
              fillStyle: chart.data.datasets[0].backgroundColor[i],
              strokeStyle: chart.data.datasets[0].backgroundColor[i],
              hidden: false,
              index: i,
            })),
        },
        onClick: () => {},
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw}${t.tooltip}`, // ✅ translated tooltip
        },
      },
    },
    elements: { arc: { borderWidth: 2, borderColor: "#ffffff" } },
  };

  return (
    <div className="w-full flex justify-center lg:h-[500px]">
      <div
        className={`w-full max-w-[450px] min-h-[300px] sm:min-h-[400px] md:min-h-[500px] 
          border border-blue-600 rounded-2xl p-4 bg-white shadow-lg mx-auto
          ${language === "ar" ? "rtl text-right" : "ltr text-left"}`}
      >
        <h1 className="font-medium text-base sm:text-lg lg:text-xl text-[#1447E6] mb-4">
          {t.title}
        </h1>

        <div className="relative min-h-[220px] sm:min-h-[280px] md:min-h-[350px]">
          <Pie data={carData} options={carOptions} plugins={[legendPositionPlugin]} />
        </div>
      </div>
    </div>
  );
}

export default Chart0;
