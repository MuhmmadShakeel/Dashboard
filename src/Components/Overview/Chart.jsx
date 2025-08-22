import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Chart() {
  // ---- Sales Chart Data ----
  const salesLabels = ["Jul", "Sep", "Oct", "Dec", "Jan", "Feb", "Apr", "Jun"];
  const salesValues = [4000, 3800, 5000, 4600, 5300, 7500, 8000, 6000];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDots, setShowDots] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(800);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < salesValues.length - 1) {
          setAnimationSpeed((prevSpeed) => Math.max(prevSpeed * 0.8, 100));
          return prev + 1;
        } else {
          clearInterval(interval);
          setShowDots(true);
          return prev;
        }
      });
    }, animationSpeed);

    return () => clearInterval(interval);
  }, [animationSpeed]);

  const salesData = {
    labels: salesLabels,
    datasets: [
      {
        label: "Sales",
        data: salesValues.map((v, i) => (i <= currentIndex ? v : null)),
        borderColor: "#6366F1",
        backgroundColor: "#6366F1",
        pointBackgroundColor: "#6366F1",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: showDots ? 6 : 0,
        pointHoverRadius: 8,
        pointHoverBorderWidth: 3,
        fill: false,
        tension: 0.4,
        borderWidth: 3,
        borderCapStyle: "round",
        borderJoinStyle: "round",
        pointStyle: "circle",
        pointHitRadius: 15,
        pointHoverBackgroundColor: "#4F46E5",
      },
    ],
  };

  const salesOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 },
    interaction: { intersect: false, mode: "index" },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        displayColors: false,
        callbacks: { label: (ctx) => `Sales: $${ctx.parsed.y}` },
        backgroundColor: "#000000",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        borderColor: "#6366F1",
        borderWidth: 1,
        padding: 12,
        bodyFont: { size: 14, weight: "bold" },
      },
    },
    scales: {
      x: {
        grid: { color: "#e5e7eb", borderDash: [4, 4], drawBorder: false },
        ticks: { padding: 10, color: "#6b7280", font: { weight: "bold" } },
      },
      y: {
        beginAtZero: true,
        max: 8000,
        ticks: {
          stepSize: 2000,
          padding: 10,
          color: "#6b7280",
          callback: (value) => (value === 0 ? "0" : `${value / 1000}k`),
          font: { weight: "bold" },
        },
        grid: { color: "#e5e7eb", borderDash: [4, 4], drawBorder: false },
      },
    },
    elements: {
      line: { cubicInterpolationMode: "monotone", tension: 0.4 },
      point: {
        radius: showDots ? 6 : 0,
        hoverRadius: 8,
        hitRadius: 15,
        backgroundColor: "#6366F1",
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    },
  };

  return (
    <div className="w-full flex justify-center items-center px-2 sm:px-4 md:px-6">
      <div
        className="w-full max-w-[900px] 
        border border-blue-600 rounded-2xl p-3 sm:p-4 md:p-6 
        bg-white shadow-lg mx-auto"
      >
        <h1 className="font-medium text-sm sm:text-base md:text-lg lg:text-xl text-[#1447E6] mb-3 sm:mb-4 text-left">
          Sales Overview
        </h1>
        <div className="relative min-h-[250px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-[500px]">
          <Line data={salesData} options={salesOptions} />
        </div>
      </div>
    </div>
  );
}

export default Chart;
