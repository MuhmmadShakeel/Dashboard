import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function AddCar() {
  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Honda City",
      category: "Sedan",
      price: 1500,
      passengers: 4,
      img: "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&h=60",
    },
    {
      id: 2,
      name: "Honda Civic",
      category: "Sedan",
      price: 2000,
      passengers: 4,
      img: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&h=60",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [newCar, setNewCar] = useState({
    name: "",
    category: "",
    price: "",
    passengers: "",
    img: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCar({ ...newCar, [name]: value });
  };

  const handleSave = () => {
    if (!newCar.name || !newCar.category || !newCar.price || !newCar.passengers || !newCar.img) {
      alert("Please fill in all fields.");
      return;
    }

    if (editingCar) {
      setCars(
        cars.map((car) =>
          car.id === editingCar.id
            ? {
                ...newCar,
                id: editingCar.id,
                price: parseInt(newCar.price),
                passengers: parseInt(newCar.passengers),
              }
            : car
        )
      );
    } else {
      const carToAdd = {
        id: cars.length + 1,
        ...newCar,
        price: parseInt(newCar.price),
        passengers: parseInt(newCar.passengers),
      };
      setCars([...cars, carToAdd]);
    }

    setNewCar({ name: "", category: "", price: "", passengers: "", img: "" });
    setEditingCar(null);
    setShowForm(false);
  };

  const handleEdit = (car) => {
    setNewCar({
      name: car.name,
      category: car.category,
      price: car.price,
      passengers: car.passengers,
      img: car.img,
    });
    setEditingCar(car);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  const sortedCars = [...cars].sort((a, b) => {
    const aMatch = a.name.toLowerCase().includes(searchQuery.toLowerCase());
    const bMatch = b.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return 0;
  });

  return (
    <>
      {/* Main container centered with fixed width */}
      <div className="px-4 sm:px-8 mt-10 w-full max-w-[1200px] mx-auto">
        {/* Add Button */}
        <button
          onClick={() => {
            setShowForm(true);
            setEditingCar(null);
            setNewCar({ name: "", category: "", price: "", passengers: "", img: "" });
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 mt-2 rounded-2xl w-full sm:w-auto shadow-md transition-all duration-300 flex items-center justify-center sm:justify-start gap-2"
        >
          <span className="text-lg">+</span> Add Services
        </button>

        {/* Cars List */}
        <div className="w-full border border-[#3367D1] mt-4 rounded-lg overflow-x-auto">
          <div className="flex justify-end p-2">
            <input
              type="text"
              placeholder="Q Search Car..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 rounded-lg border-transparent hover:border hover:border-[#1447E6] focus:outline-none focus:ring-2 focus:ring-[#1447E6] text-[#1447E6] placeholder-[#1447E6] transition-all duration-300"
            />
          </div>

          <div className="text-[#3367D1] font-semibold text-xl sm:text-2xl ml-2 mt-2">
            Cars List
          </div>

          {/* Table header (desktop only) */}
          <div className="hidden sm:grid grid-cols-5 items-center text-[#3367D1] mt-5 p-3 font-medium">
            <div>Name</div>
            <div>Category</div>
            <div>Price (KM)</div>
            <div>Passengers</div>
            <div className="text-center">Actions</div>
          </div>

          {/* Cars */}
          {sortedCars.map((car) => (
            <div key={car.id} className="border-t border-gray-300">
              {/* Desktop View */}
              <div className="hidden sm:grid grid-cols-5 items-center p-3 text-[#3367D1] gap-2">
                <div className="flex items-center gap-2">
                  <img src={car.img} alt={car.name} className="w-12 h-12 object-cover rounded-full" />
                  <span className="font-medium">{car.name}</span>
                </div>
                <div>{car.category}</div>
                <div>${car.price}</div>
                <div>{car.passengers}</div>
                <div className="flex gap-3 justify-center">
                  <FiEdit
                    className="cursor-pointer"
                    color="#3367D1"
                    size={20}
                    onClick={() => handleEdit(car)}
                  />
                  <FiTrash2
                    className="cursor-pointer"
                    color="red"
                    size={20}
                    onClick={() => handleDelete(car.id)}
                  />
                </div>
              </div>

              {/* Mobile View */}
              <div className="grid sm:hidden p-3 gap-2 text-[#3367D1] text-sm">
                <div className="flex items-center gap-2">
                  <img src={car.img} alt={car.name} className="w-12 h-12 object-cover rounded-full" />
                  <span className="font-medium">{car.name}</span>
                </div>
                <div><span className="font-semibold">Category:</span> {car.category}</div>
                <div><span className="font-semibold">Price:</span> ${car.price}</div>
                <div><span className="font-semibold">Passengers:</span> {car.passengers}</div>
                <div className="flex gap-4 mt-2">
                  <button
                    onClick={() => handleEdit(car)}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-blue-100 text-blue-700"
                  >
                    <FiEdit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(car.id)}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-red-100 text-red-700"
                  >
                    <FiTrash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Car Form (Modal) */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full sm:w-[400px]">
            <h2 className="text-xl font-semibold text-[#3367D1] mb-4">
              {editingCar ? "Edit Car" : "Add New Car"}
            </h2>
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Car Name"
                value={newCar.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="category"
                placeholder="Category"
                value={newCar.category}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                name="price"
                placeholder="Price per KM"
                value={newCar.price}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                name="passengers"
                placeholder="Passengers"
                value={newCar.passengers}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="img"
                placeholder="Image URL"
                value={newCar.img}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingCar(null);
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                {editingCar ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AddCar;
