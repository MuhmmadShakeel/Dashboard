import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useLanguage } from "../LanguageContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Sales0() {
  const { language } = useLanguage();
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    // Labels in English and Arabic
    const labelsEn = ["January", "February", "March", "April", "May", "June"];
    const labelsAr = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];

    setChartData({
      labels: language === "ar" ? labelsAr : labelsEn,
      datasets: [
        {
          label: language === "ar" ? "المبيعات الشهرية" : "Monthly Sales",
          data: [65, 59, 80, 81, 56, 55],
          fill: false,
          borderColor: "rgba(75,192,192,1)",
          tension: 0.1,
        },
      ],
    });
  }, [language]); // update labels when language changes

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: language === "ar" ? "إحصائيات المبيعات" : "Sales Statistics",
        font: {
          size: 18,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: language === "ar" ? "الأشهر" : "Months",
          font: {
            size: 14,
          },
        },
      },
      y: {
        title: {
          display: true,
          text: language === "ar" ? "عدد المبيعات" : "Number of Sales",
          font: {
            size: 14,
          },
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-md p-6">
        {chartData.labels ? (
          <Line data={chartData} options={options} />
        ) : (
          <p>{language === "ar" ? "جار التحميل..." : "Loading..."}</p>
        )}
      </div>
    </div>
  );
}

export default Sales0;
