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

// ✅ Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Chart1 = () => {
  const chartRef = useRef(null);
  const [barThickness, setBarThickness] = useState(250); // default for desktop

  // ✅ Responsive bar thickness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setBarThickness(80); // mobile (small to avoid overlap)
      } else if (window.innerWidth < 1024) {
        setBarThickness(150); // tablet
      } else {
        setBarThickness(250); // desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Real sales values
  const data = {
    labels: ["Website", "Mobile App"],
    datasets: [
      {
        label: "Sales",
        data: [45000, 30000], // ✅ real values
        backgroundColor: ["#8B5CF6", "#6366F1"],
        borderWidth: 0,
        barThickness: barThickness,
        maxBarThickness: 250,
      },
    ],
  };

  // ✅ Proper scaling for $ values
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // hide legend (optional)
      },
      tooltip: {
        callbacks: {
          label: (context) => `$${context.raw.toLocaleString()}`, // show exact $ value
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false, // remove vertical grid lines
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
      y: {
        beginAtZero: true,
        max: 50000, // ✅ scale fits your values
        ticks: {
          stepSize: 10000,
          callback: (value) => `$${(value / 1000).toFixed(0)}k`, // show in $k
          color: "#6B7280",
          font: {
            size: 12,
          },
        },
        grid: {
          color: "#E5E7EB",
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 w-full h-[400px]">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
        Sales by Platform
      </h2>
      <div className="w-full h-full">
        <Bar ref={chartRef} data={data} options={options} />
      </div>
    </div>
  );
};

export default Chart1;
