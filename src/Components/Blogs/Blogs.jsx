import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Button from "./Button";
import men from "../../Components/Images/men.jpg";
import web from "../../Components/Images/web.jpg";
import car from "../../Components/Images/car.jpg";

const Blogs = () => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Add Blog",
      author: "Charles Babbage",
      image: men,
    },
    {
      id: 2,
      title: "Website Development",
      author: "Muhammad Shakeel",
      image: web,
    },
    {
      id: 3,
      title: "Your Journey Starts Here",
      author: "Muhammad Shakeel",
      image: car,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: "",
    image: "",
  });

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  // Handle input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add or Update blog
  const handleSave = () => {
    if (!formData.title || !formData.description || !formData.author) {
      alert("Please fill in all required fields.");
      return;
    }

    if (editingBlogId) {
      // update
      setBlogs((prev) =>
        prev.map((b) =>
          b.id === editingBlogId ? { ...formData, id: editingBlogId } : b
        )
      );
    } else {
      // add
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

    // reset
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
    setFormData({ title: "", description: "", author: "", image: "" });
    setEditingBlogId(null);
    setShowForm(false);
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:ml-60 md:ml-0 lg:px-10 py-4">
      {/* Nav */}
      <nav className="lg:hidden relative top-10 left-0 right-0 z-50 bg-white border-b border-blue-400 py-3 shadow-sm">
        <div className="text-[#0000FF] font-semibold text-xl sm:text-2xl text-center">
          Blogs
        </div>
      </nav>

      <nav className="hidden lg:block w-full border-b border-blue-400 absolute top-0 py-3 left-57 shadow-sm bg-white">
        <div className="text-[#0000FF] font-semibold ml-5 text-2xl">Blogs</div>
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
            <h1 className="text-xl font-semibold text-[#0000FF]">Total Blogs</h1>
            <p className="text-2xl font-bold text-[#0000FF]">{blogs.length}</p>
          </div>
        </div>

        {/* Add Button */}
        <div className="mt-6">
          <Button
            text={editingBlogId ? "Edit Blog" : "Add Blog"}
            bgHover="black"
            textHover="white"
            onClick={() => {
              setShowForm(true);
              setEditingBlogId(null);
              setFormData({ title: "", description: "", author: "", image: "" });
            }}
          />
        </div>

        {/* Blog Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-md p-6 my-8 border border-blue-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {editingBlogId ? "Update Blog" : "Add New Blog"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter blog title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Author
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter author name"
                />
              </div>
            
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL (optional)
                </label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter image URL"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={handleCancel}
                className="px-6 py-2 rounded-lg border border-gray-400 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Blog Cards */}
        <h1 className="font-bold text-3xl text-center text-[#1447E6] mb-6">
          Blog Administration Section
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
                  alt={blog.title}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#155DFC]">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    By {blog.author}
                  </p>
                  <div className="mt-4 flex gap-4">
                    <button
                      onClick={() => handleEdit(blog)}
                      className="px-4 py-2 bg-[#155DFC] text-white rounded-lg cursor-pointer hover:bg-blue-700"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="px-4 py-2 bg-[#E7000B] text-white rounded-lg cursor-pointer hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-gray-500 col-span-3">
              No blogs found. Click "Add Blog" to create your first blog post.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
