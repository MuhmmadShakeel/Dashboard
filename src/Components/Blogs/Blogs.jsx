import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Button from "./Button";
import men from "../../Components/Images/men.jpg";
import web from "../../Components/Images/web.jpg";
import car from "../../Components/Images/car.jpg";
import { useLanguage } from "../LanguageContext"; // ✅ hook for language toggle

// ✅ VIP Modal Component (Fixed 400x400)
const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Transparent background with blur */}
      <div
        className="absolute inset-0 bg-[#5b5b5b4d]"
        onClick={onClose}
      ></div>

      {/* Modal Content (fixed 400px × 400px) */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl p-6 z-10 
        w-[400px] h-[400px] flex flex-col overflow-y-auto animate-scaleUp"
      >
        {children}
      </div>
    </div>
  );
};

// ✅ Smooth animation
const styles = `
@keyframes scaleUp {
  from { transform: scale(0.85); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.animate-scaleUp {
  animation: scaleUp 0.3s ease-out;
}
`;

const Blogs = () => {
  const { language } = useLanguage();

  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: { en: "Add Blog", ar: "إضافة مدونة" },
      description: {
        en: "This blog explains how to add a new blog post.",
        ar: "توضح هذه المدونة كيفية إضافة منشور جديد.",
      },
      author: "Charles Babbage",
      image: men,
    },
    {
      id: 2,
      title: { en: "Website Development", ar: "تطوير المواقع" },
      description: {
        en: "Insights on modern website development practices.",
        ar: "رؤى حول ممارسات تطوير المواقع الحديثة.",
      },
      author: "Muhammad Shakeel",
      image: web,
    },
    {
      id: 3,
      title: { en: "Your Journey Starts Here", ar: "رحلتك تبدأ من هنا" },
      description: {
        en: "Motivational insights to begin your journey.",
        ar: "رؤى تحفيزية لبدء رحلتك.",
      },
      author: "Muhammad Shakeel",
      image: car,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [formData, setFormData] = useState({
    title: { en: "", ar: "" },
    description: { en: "", ar: "" },
    author: "",
    image: "",
  });

  // ✅ English & Arabic labels
  const labels = {
    en: {
      blogs: "Blogs",
      totalBlogs: "Total Blogs",
      addBlog: "Add Blog",
      editBlog: "Edit Blog",
      addNewBlog: "Add New Blog",
      updateBlog: "Update Blog",
      cancel: "Cancel",
      save: "Save",
      title: "Title",
      description: "Description",
      author: "Author",
      imageUrl: "Image URL (optional)",
      sectionTitle: "Blog Administration Section",
      noBlogs: 'No blogs found. Click "Add Blog" to create your first blog post.',
      update: "Update",
      delete: "Delete",
    },
    ar: {
      blogs: "المدونات",
      totalBlogs: "إجمالي المدونات",
      addBlog: "إضافة مدونة",
      editBlog: "تعديل مدونة",
      addNewBlog: "إضافة مدونة جديدة",
      updateBlog: "تحديث مدونة",
      cancel: "إلغاء",
      save: "حفظ",
      title: "العنوان",
      description: "الوصف",
      author: "المؤلف",
      imageUrl: "رابط الصورة (اختياري)",
      sectionTitle: "قسم إدارة المدونات",
      noBlogs: "لم يتم العثور على مدونات. اضغط على إضافة مدونة لإنشاء أول منشور.",
      update: "تحديث",
      delete: "حذف",
    },
  };

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  // Handle input
  const handleInputChange = (e, field, lang) => {
    const { value } = e.target;
    if (field === "title" || field === "description") {
      setFormData((prev) => ({
        ...prev,
        [field]: { ...prev[field], [lang]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  // Add or Update blog
  const handleSave = () => {
    if (!formData.title.en || !formData.description.en || !formData.author) {
      alert("Please fill in all required fields.");
      return;
    }

    if (editingBlogId) {
      setBlogs((prev) =>
        prev.map((b) =>
          b.id === editingBlogId ? { ...formData, id: editingBlogId } : b
        )
      );
    } else {
      setBlogs((prev) => [
        ...prev,
        {
          ...formData,
          id: Date.now(),
          image:
            formData.image ||
            "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
        },
      ]);
    }

    handleCancel();
  };

  // Edit blog
  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      author: blog.author,
      image: blog.image,
    });
    setEditingBlogId(blog.id);
    setShowForm(true);
  };

  // Delete blog
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    }
  };

  // Cancel
  const handleCancel = () => {
    setFormData({
      title: { en: "", ar: "" },
      description: { en: "", ar: "" },
      author: "",
      image: "",
    });
    setEditingBlogId(null);
    setShowForm(false);
  };

  return (
    <div
      className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4"
      dir={language === "ar" ? "rtl" : "ltr"} // ✅ RTL for Arabic
    >
      {/* Inject animation styles */}
      <style>{styles}</style>

      {/* Nav */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center">
          {labels[language].blogs}
        </div>
      </nav>

      <nav className="hidden lg:block w-full border-b border-blue-400 absolute top-0 py-3 left-57 shadow-sm bg-white">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">
          {labels[language].blogs}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 pt-24 pb-10 w-full">
        {/* Stats Card */}
        <div
          data-aos="fade-up"
          className="sm:w-64 bg-white shadow-md rounded-xl p-4 flex items-center space-x-3 border border-blue-200 
          transition-transform duration-500 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#0000FF]"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <path d="M3 6h18"></path>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>

          <div>
            <h1 className="text-xl font-semibold text-[#0000FF]">
              {labels[language].totalBlogs}
            </h1>
            <p className="text-2xl font-bold text-[#0000FF]">{blogs.length}</p>
          </div>
        </div>

        {/* Add Button */}
        <div className="mt-6">
          <Button
            text={
              editingBlogId ? labels[language].editBlog : labels[language].addBlog
            }
            bgHover="black"
            textHover="white"
            onClick={() => {
              setShowForm(true);
              setEditingBlogId(null);
              setFormData({
                title: { en: "", ar: "" },
                description: { en: "", ar: "" },
                author: "",
                image: "",
              });
            }}
          />
        </div>

        {/* Blog Form inside Modal */}
        {showForm && (
          <Modal onClose={handleCancel}>
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              {editingBlogId
                ? labels[language].updateBlog
                : labels[language].addNewBlog}
            </h2>
            <div className="flex-1 overflow-y-auto space-y-3">
              <input
                type="text"
                value={formData.title.en}
                onChange={(e) => handleInputChange(e, "title", "en")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder="Title (EN)"
              />
              <input
                type="text"
                value={formData.title.ar}
                onChange={(e) => handleInputChange(e, "title", "ar")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder="العنوان (AR)"
              />
              <textarea
                value={formData.description.en}
                onChange={(e) => handleInputChange(e, "description", "en")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder="Description (EN)"
              />
              <textarea
                value={formData.description.ar}
                onChange={(e) => handleInputChange(e, "description", "ar")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder="الوصف (AR)"
              />
              <input
                type="text"
                value={formData.author}
                onChange={(e) => handleInputChange(e, "author")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder={labels[language].author}
              />
              <input
                type="text"
                value={formData.image}
                onChange={(e) => handleInputChange(e, "image")}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder={labels[language].imageUrl}
              />
            </div>
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm hover:bg-gray-100"
              >
                {labels[language].cancel}
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                {labels[language].save}
              </button>
            </div>
          </Modal>
        )}

        {/* Blog Cards */}
        <h1 className="font-bold text-3xl text-center text-[#1447E6] mb-6">
          {labels[language].sectionTitle}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-transform duration-500 hover:scale-105"
              >
                <img
                  src={blog.image}
                  alt={blog.title[language]}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#155DFC]">
                    {blog.title[language]}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    {blog.description[language]}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    {language === "ar" ? "بواسطة" : "By"} {blog.author}
                  </p>
                  <div className="mt-4 flex gap-4">
                    <button
                      onClick={() => handleEdit(blog)}
                      className="px-4 py-2 bg-[#155DFC] text-white rounded-lg cursor-pointer hover:bg-blue-700"
                    >
                      {labels[language].update}
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="px-4 py-2 bg-[#E7000B] text-white rounded-lg cursor-pointer hover:bg-red-700"
                    >
                      {labels[language].delete}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-gray-500 col-span-3">
              {labels[language].noBlogs}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
