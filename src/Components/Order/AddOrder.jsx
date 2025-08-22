import React, { useState } from "react";
import { FiEye } from "react-icons/fi";

function AddOrder() {
  const [orders] = useState([
    {
      id: 1,
      name: "Ali Khan",
      email: "ali@example.com",
      total: 250,
      status: "Completed",
      date: "2025-08-15",
      pickup: "Bahawalpur",
      dropoff: "Multan",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      email: "sara@example.com",
      total: 420,
      status: "Pending",
      date: "2025-08-12",
      pickup: "Lahore",
      dropoff: "Karachi",
    },
    {
      id: 3,
      name: "Hassan Raza",
      email: "hassan@example.com",
      total: 180,
      status: "Cancelled",
      date: "2025-08-10",
      pickup: "Islamabad",
      dropoff: "Peshawar",
    },
    // ... rest of your data
  ]);

  const statusClasses = {
    Completed: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Cancelled: "bg-red-100 text-red-600",
  };

  return (
    <div className="w-full max-w-7xl mx-auto border border-gray-300 rounded-xl shadow-sm p-4 mt-6 bg-white">
      <div className="text-[#3367D1] font-semibold text-xl mb-4">
        Orders List
      </div>

      {/* Scrollable Section */}
      <div className="overflow-x-auto">
        <div className="min-w-[1200px]">
          {/* Table Header */}
          <div className="hidden md:flex justify-between items-center text-[#3367D1] mt-2 p-3 lg:w-full font-semibold text-sm border-b border-gray-300">
            <div className="w-[160px]">Customer Name</div>
            <div className="w-[220px]">Customer Email</div>
            <div className="w-[100px]">Total</div>
            <div className="w-[120px]">Status</div>
            <div className="w-[120px]">Date</div>
            <div className="w-[180px]">Pickup</div>
            <div className="w-[180px]">Dropoff</div>
            <div className="w-[100px] text-center">Actions</div>
          </div>

          {/* Table Rows */}
          {orders.map((order) => (
            <div key={order.id} className="border-b border-gray-300">
              {/* Desktop Row */}
              <div className="hidden md:flex justify-between items-center p-3 text-sm">
                <div className="w-[160px] font-medium text-black">
                  {order.name}
                </div>
                <div className="w-[220px] text-black">{order.email}</div>
                <div className="w-[100px] font-medium text-black">
                  ${order.total}
                </div>
                <div className="w-[120px]">
                  <span
                    className={`px-3 py-1 rounded-2xl text-xs font-semibold ${statusClasses[order.status]}`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="w-[120px] text-[#1447E6]">{order.date}</div>
                <div className="w-[180px] text-[#1447E6]">{order.pickup}</div>
                <div className="w-[180px] text-[#1447E6]">{order.dropoff}</div>
                <div className="w-[100px] flex justify-center">
                  <button className="p-2 rounded-full hover:bg-gray-100">
                    <FiEye size={16} className="text-[#1447E6]" />
                  </button>
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="flex flex-col md:hidden p-4 text-sm">
                <div className="font-semibold text-[#3367D1] mb-2">
                  {order.name}
                </div>
                <div className="text-black mb-1">
                  <span className="font-semibold">Email:</span> {order.email}
                </div>
                <div className="text-black mb-1">
                  <span className="font-semibold">Total:</span> ${order.total}
                </div>
                <div className="mb-1">
                  <span className="font-semibold">Status:</span>{" "}
                  <span
                    className={`px-2 py-0.5 rounded-2xl text-xs font-medium ${statusClasses[order.status]}`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="text-[#1447E6] mb-1">
                  <span className="font-semibold text-black">Date:</span>{" "}
                  {order.date}
                </div>
                <div className="text-[#1447E6] mb-1">
                  <span className="font-semibold text-black">Pickup:</span>{" "}
                  {order.pickup}
                </div>
                <div className="text-[#1447E6] mb-2">
                  <span className="font-semibold text-black">Dropoff:</span>{" "}
                  {order.dropoff}
                </div>
                <div className="flex justify-start">
                  <button className="px-4 py-1 border rounded-md text-[#1447E6] flex items-center gap-2 text-xs font-medium">
                    <FiEye size={14} /> View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AddOrder;
