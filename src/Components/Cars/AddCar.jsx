import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useLanguage } from "../LanguageContext"; // ✅ fixed import path

function AddCar() {
  const { language } = useLanguage(); // get current language

  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Honda City",
      nameAr: "هوندا سيتي",
      category: "Sedan",
      categoryAr: "سيدان",
      price: 1500,
      passengers: 4,
      img: "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&h=60",
    },
    {
      id: 2,
      name: "Honda Civic",
      nameAr: "هوندا سيفيك",
      category: "Sedan",
      categoryAr: "سيدان",
      price: 2000,
      passengers: 4,
      img: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&h=60",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [newCar, setNewCar] = useState({
    name: "",
    nameAr: "",
    category: "",
    categoryAr: "",
    price: "",
    passengers: "",
    img: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  // Convert numbers to Arabic numerals if language is Arabic
  const toArabicNumbers = (num) => {
    if (language !== "ar") return num;
    const arabicDigits = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
    return num.toString().replace(/\d/g, (d) => arabicDigits[d]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCar({ ...newCar, [name]: value });
  };

  const handleSave = () => {
    if (!newCar.name || !newCar.category || !newCar.price || !newCar.passengers || !newCar.img) {
      alert(language === "ar" ? "يرجى ملء جميع الحقول." : "Please fill in all fields.");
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

    setNewCar({ name: "", nameAr: "", category: "", categoryAr: "", price: "", passengers: "", img: "" });
    setEditingCar(null);
    setShowForm(false);
  };

  const handleEdit = (car) => {
    setNewCar({
      name: car.name,
      nameAr: car.nameAr || "",
      category: car.category,
      categoryAr: car.categoryAr || "",
      price: car.price,
      passengers: car.passengers,
      img: car.img,
    });
    setEditingCar(car);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(language === "ar" ? "هل أنت متأكد من حذف هذه السيارة؟" : "Are you sure you want to delete this car?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  const sortedCars = [...cars].sort((a, b) => {
    const aMatch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || (a.nameAr && a.nameAr.includes(searchQuery));
    const bMatch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || (b.nameAr && b.nameAr.includes(searchQuery));
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return 0;
  });

  return (
    <>
      <div className="lg:w-[970px] mx-auto px-4 sm:px-6 mt-10">
        <button
          onClick={() => {
            setShowForm(true);
            setEditingCar(null);
            setNewCar({ name: "", nameAr: "", category: "", categoryAr: "", price: "", passengers: "", img: "" });
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 mt-2 rounded-2xl w-full sm:w-auto shadow-md transition-all duration-300 flex items-center justify-center sm:justify-start gap-2"
        >
          <span className="text-lg">+</span> {language === "ar" ? "إضافة سيارة" : "Add Services"}
        </button>

        <div className="w-full border border-[#3367D1] mt-4 rounded-lg overflow-x-auto">
          <div className="flex justify-end p-2">
            <input
              type="text"
              placeholder={language === "ar" ? "ابحث عن السيارة..." : "Search Car..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 rounded-lg border-transparent hover:border hover:border-[#1447E6] focus:outline-none focus:ring-2 focus:ring-[#1447E6] text-[#1447E6] placeholder-[#1447E6] transition-all duration-300"
            />
          </div>

          <div className="text-[#3367D1] font-semibold text-xl sm:text-2xl ml-2 mt-2">
            {language === "ar" ? "قائمة السيارات" : "Cars List"}
          </div>

          <div className="hidden sm:grid grid-cols-5 items-center text-[#3367D1] mt-5 p-3 font-medium">
            <div>{language === "ar" ? "الاسم" : "Name"}</div>
            <div>{language === "ar" ? "الفئة" : "Category"}</div>
            <div>{language === "ar" ? "السعر (كم)" : "Price (KM)"}</div>
            <div>{language === "ar" ? "الركاب" : "Passengers"}</div>
            <div className="text-center">{language === "ar" ? "الإجراءات" : "Actions"}</div>
          </div>

          {sortedCars.map((car) => (
            <div key={car.id} className="border-t border-gray-300">
              <div className="hidden sm:grid grid-cols-5 items-center p-3 text-[#3367D1] gap-2">
                <div className="flex items-center gap-2">
                  <img src={car.img} alt={car.name} className="w-12 h-12 object-cover rounded-full" />
                  <span className="font-medium">{language === "ar" ? car.nameAr || car.name : car.name}</span>
                </div>
                <div>{language === "ar" ? car.categoryAr || car.category : car.category}</div>
                <div>${toArabicNumbers(car.price)}</div>
                <div>{toArabicNumbers(car.passengers)}</div>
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

              <div className="grid sm:hidden p-3 gap-2 text-[#3367D1] text-sm">
                <div className="flex items-center gap-2">
                  <img src={car.img} alt={car.name} className="w-12 h-12 object-cover rounded-full" />
                  <span className="font-medium">{language === "ar" ? car.nameAr || car.name : car.name}</span>
                </div>
                <div><span className="font-semibold">{language === "ar" ? "الفئة:" : "Category:"}</span> {language === "ar" ? car.categoryAr || car.category : car.category}</div>
                <div><span className="font-semibold">{language === "ar" ? "السعر:" : "Price:"}</span> ${toArabicNumbers(car.price)}</div>
                <div><span className="font-semibold">{language === "ar" ? "الركاب:" : "Passengers:"}</span> {toArabicNumbers(car.passengers)}</div>
                <div className="flex gap-4 mt-2">
                  <button
                    onClick={() => handleEdit(car)}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-blue-100 text-blue-700"
                  >
                    <FiEdit size={14} /> {language === "ar" ? "تعديل" : "Edit"}
                  </button>
                  <button
                    onClick={() => handleDelete(car.id)}
                    className="flex items-center gap-1 px-3 py-1 text-xs rounded bg-red-100 text-red-700"
                  >
                    <FiTrash2 size={14} /> {language === "ar" ? "حذف" : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full sm:w-[400px]">
            <h2 className="text-xl font-semibold text-[#3367D1] mb-4">
              {editingCar ? (language === "ar" ? "تعديل السيارة" : "Edit Car") : (language === "ar" ? "إضافة سيارة جديدة" : "Add New Car")}
            </h2>
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder={language === "ar" ? "اسم السيارة (إنجليزي)" : "Car Name"}
                value={newCar.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="nameAr"
                placeholder={language === "ar" ? "اسم السيارة (عربي)" : "Car Name (Arabic)"}
                value={newCar.nameAr}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="category"
                placeholder={language === "ar" ? "الفئة (إنجليزي)" : "Category"}
                value={newCar.category}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="categoryAr"
                placeholder={language === "ar" ? "الفئة (عربي)" : "Category (Arabic)"}
                value={newCar.categoryAr}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                name="price"
                placeholder={language === "ar" ? "السعر لكل كم" : "Price per KM"}
                value={newCar.price}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                name="passengers"
                placeholder={language === "ar" ? "عدد الركاب" : "Passengers"}
                value={newCar.passengers}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                name="img"
                placeholder={language === "ar" ? "رابط الصورة" : "Image URL"}
                value={newCar.img}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingCar(null);
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
              >
                {language === "ar" ? "إلغاء" : "Cancel"}
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                {editingCar ? (language === "ar" ? "تحديث" : "Update") : (language === "ar" ? "حفظ" : "Save")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AddCar;
