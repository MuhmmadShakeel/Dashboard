import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

function AddUser() {
  const [users] = useState([
    { id: 1, name: "Ali", email: "ali@example.com", role: "Admin", status: "Verified" },
    { id: 2, name: "Sara", email: "sara@example.com", role: "User", status: "Unverified" },
    { id: 3, name: "Hamza", email: "hamza@example.com", role: "Admin", status: "Verified" },
    { id: 4, name: "Noor", email: "noor@example.com", role: "User", status: "Unverified" },
    { id: 5, name: "Ahmed", email: "ahmed@example.com", role: "User", status: "Verified" },
    { id: 6, name: "Fatima", email: "fatima@example.com", role: "Admin", status: "Unverified" },
    { id: 7, name: "Usman", email: "usman@example.com", role: "User", status: "Verified" },
    { id: 8, name: "Ayesha", email: "ayesha@example.com", role: "User", status: "Unverified" },
    { id: 9, name: "Bilal", email: "bilal@example.com", role: "Admin", status: "Verified" },
    { id: 10, name: "Hina", email: "hina@example.com", role: "User", status: "Unverified" },
    { id: 11, name: "Zain", email: "zain@example.com", role: "Admin", status: "Verified" },
    { id: 12, name: "Kiran", email: "kiran@example.com", role: "User", status: "Unverified" },
    { id: 13, name: "Danish", email: "danish@example.com", role: "User", status: "Verified" },
    { id: 14, name: "Iqra", email: "iqra@example.com", role: "Admin", status: "Unverified" },
    { id: 15, name: "Muneeb", email: "muneeb@example.com", role: "User", status: "Verified" },
    { id: 16, name: "Sana", email: "sana@example.com", role: "Admin", status: "Unverified" },
    { id: 17, name: "Hassan", email: "hassan@example.com", role: "User", status: "Verified" },
    { id: 18, name: "Maha", email: "maha@example.com", role: "User", status: "Unverified" },
    { id: 19, name: "Noman", email: "noman@example.com", role: "Admin", status: "Verified" },
    { id: 20, name: "Tania", email: "tania@example.com", role: "User", status: "Unverified" },
    { id: 21, name: "Farhan", email: "farhan@example.com", role: "User", status: "Verified" },
    { id: 22, name: "Laiba", email: "laiba@example.com", role: "Admin", status: "Verified" },
    { id: 23, name: "Rehan", email: "rehan@example.com", role: "User", status: "Unverified" },
    { id: 24, name: "Sadia", email: "sadia@example.com", role: "User", status: "Verified" },
    { id: 25, name: "Arslan", email: "arslan@example.com", role: "Admin", status: "Unverified" },
    { id: 26, name: "Mehwish", email: "mehwish@example.com", role: "User", status: "Verified" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [alertMessage, setAlertMessage] = useState(""); // alert state

  const handleRoleUpdate = (role) => {
    setAlertMessage(`${role} has been updated successfully`);
    setTimeout(() => setAlertMessage(""), 2000); // hide after 2s
  };

  const filteredUsers = [...users].sort((a, b) => {
    const aMatch =
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.email.toLowerCase().includes(searchTerm.toLowerCase());
    const bMatch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase());

    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return 0;
  });

  return (
    <div className="w-full px-2 sm:px-4 md:px-8 mt-8 flex justify-center overflow-x-hidden">
      <div className="w-full max-w-7xl border border-[#3367D1] rounded-lg shadow-md bg-white">

        {/* ✅ Small Custom Alert */}
        {alertMessage && (
          <div className="mx-auto my-3 px-4 py-2 w-auto h-auto flex items-center justify-center border border-[#1447E6] bg-[#F5F8FF] rounded-md shadow text-[#1447E6] font-medium text-sm">
            {alertMessage}
          </div>
        )}

        {/* Search Input */}
        <div className="flex justify-end p-3">
          <input
            type="text"
            placeholder="Q Search User..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1447E6] focus:border-[#1447E6] text-[#1447E6] placeholder-[#1447E6] transition-all duration-300"
          />
        </div>

        <div className="text-[#3367D1] font-semibold text-xl ml-4 mt-2">
          Users List
        </div>

        {/* Table Header - Desktop */}
        <div className="hidden md:flex justify-between items-center text-[#3367D1] mt-5 p-3 font-semibold text-sm border-b border-gray-300">
          <div className="flex-[2] min-w-0">Name</div>
          <div className="flex-[3] min-w-0">Email</div>
          <div className="flex-[1] min-w-0">Role</div>
          <div className="flex-[1] min-w-0">Status</div>
          <div className="flex-[1] text-center min-w-0">Actions</div>
        </div>

        {filteredUsers.map((user) => (
          <div key={user.id} className="border-t border-gray-300 hover:bg-gray-50 transition">

            {/* Desktop Row */}
            <div className="hidden md:flex justify-between items-center p-3 text-[#3460E9] text-sm">
              <div className="flex-[2] flex items-center gap-2 min-w-0">
                <div className="w-[32px] h-[32px] flex items-center justify-center bg-[#1447E6] rounded-full text-sm font-bold text-white shadow">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium truncate">{user.name}</span>
              </div>
              <div className="flex-[3] text-black truncate">{user.email}</div>
              <div className="flex-[1]">
                <button className="px-2 py-0.5 rounded-2xl text-xs font-medium bg-[#193CB8] text-white">
                  {user.role}
                </button>
              </div>
              <div className="flex-[1]">
                <button
                  className={`px-2 py-0.5 rounded-2xl text-xs font-medium ${
                    user.status === "Verified" ? "bg-[#016630]" : "bg-[#9F0712]"
                  } text-white`}
                >
                  {user.status}
                </button>
              </div>
              <div className="flex-[1] flex justify-center">
                <details className="group relative">
                  <summary className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded-md text-[#3367D1] text-xs font-medium">
                    Manage <FiChevronDown size={14} />
                  </summary>
                  <ul className="absolute mt-1 w-28 bg-white border rounded-md shadow-lg hidden group-open:block z-10 text-xs text-black">
                    <li
                      onClick={() => handleRoleUpdate("Admin")}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Admin
                    </li>
                    <li
                      onClick={() => handleRoleUpdate("User")}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      User
                    </li>
                  </ul>
                </details>
              </div>
            </div>

            {/* Mobile Card */}
            <div className="flex flex-col md:hidden p-4 text-[#3460E9] text-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-[32px] h-[32px] flex items-center justify-center bg-[#1447E6] rounded-full text-sm font-bold text-white shadow">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="text-black mb-1">
                <span className="font-semibold">Email: </span>{user.email}
              </div>
              <div className="mb-1">
                <span className="font-semibold">Role: </span>
                <button className="ml-2 px-2 py-0.5 rounded-2xl text-xs font-medium bg-[#193CB8] text-white">
                  {user.role}
                </button>
              </div>
              <div className="mb-2">
                <span className="font-semibold">Status: </span>
                <button
                  className={`ml-2 px-2 py-0.5 rounded-2xl text-xs font-medium ${
                    user.status === "Verified" ? "bg-[#016630]" : "bg-[#9F0712]"
                  } text-white`}
                >
                  {user.status}
                </button>
              </div>
              <div className="flex justify-start">
                <details className="group relative">
                  <summary className="flex items-center gap-1 cursor-pointer px-3 py-1 rounded-md text-[#3367D1] text-xs font-medium border">
                    Manage <FiChevronDown size={14} />
                  </summary>
                  <ul className="absolute mt-1 w-28 bg-white border rounded-md shadow-lg hidden group-open:block z-10 text-xs text-black">
                    <li
                      onClick={() => handleRoleUpdate("Admin")}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Admin
                    </li>
                    <li
                      onClick={() => handleRoleUpdate("User")}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      User
                    </li>
                  </ul>
                </details>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddUser;
