import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaCarSide, FaTimes } from "react-icons/fa";
import { LuUsers } from "react-icons/lu";
import { FiDollarSign } from "react-icons/fi";
import { CiShoppingCart } from "react-icons/ci";
import { LiaBlogSolid } from "react-icons/lia";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024); // switch at lg breakpoint
  const location = useLocation();

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024; // lg breakpoint
      setIsMobile(mobile);
      if (!mobile) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar on route change (mobile only)
  useEffect(() => {
    if (isMobile) setOpen(false);
  }, [location, isMobile]);

  return (
    <>
      {/* Mobile / Tablet Top Bar */}
      {isMobile && (
        <div className="mobile-top-bar">
          <h1>Dashboard</h1>
          <button
            onClick={() => setOpen(!open)}
            className="menu-toggle"
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`sidebar ${
          open ? "sidebar-open" : ""
        } ${isMobile ? "mobile-sidebar" : "desktop-sidebar"}`}
      >
        {/* Sidebar Header (Desktop only) */}
        {!isMobile && (
          <div className="ml-6 mt-3 text-[#155DFC]">
            <h1>
              <FaBars />
            </h1>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="nav-links mt-8">
          <Link
            to="/overview"
            className={`nav-link ${
              location.pathname === "/overview" ? "active" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="overview-icon"
            >
              <line x1="18" x2="18" y1="20" y2="10"></line>
              <line x1="12" x2="12" y1="20" y2="4"></line>
              <line x1="6" x2="6" y1="20" y2="14"></line>
            </svg>
            <span>Overview</span>
          </Link>

          <Link
            to="/cars"
            className={`nav-link ${location.pathname === "/cars" ? "active" : ""}`}
          >
            <FaCarSide className="cars-icon" />
            <span>Cars</span>
          </Link>

          <Link
            to="/users"
            className={`nav-link ${location.pathname === "/users" ? "active" : ""}`}
          >
            <LuUsers className="users-icon" />
            <span>Users</span>
          </Link>

          <Link
            to="/sales"
            className={`nav-link ${location.pathname === "/sales" ? "active" : ""}`}
          >
            <FiDollarSign className="sales-icon" />
            <span>Sales</span>
          </Link>

          <Link
            to="/orders"
            className={`nav-link ${location.pathname === "/orders" ? "active" : ""}`}
          >
            <CiShoppingCart className="orders-icon" />
            <span>Orders</span>
          </Link>

          <Link
            to="/blogs"
            className={`nav-link ${location.pathname === "/blogs" ? "active" : ""}`}
          >
            <LiaBlogSolid className="blogs-icon" />
            <span>Blogs</span>
          </Link>
        </nav>
      </div>

      {/* Mobile Overlay */}
      {open && isMobile && (
        <div className="mobile-overlay" onClick={() => setOpen(false)}></div>
      )}

      {/* Styles */}
      <style jsx>{`
        /* -----------------------------------------
           Global guards (prevent horizontal scroll)
           ----------------------------------------- */
        :root {
          --sidebar-w: 240px; /* matches Tailwind lg:ml-60 (15rem) */
        }

        html,
        body {
          width: 100%;
        }

        /* Prevent x-scroll universally; keeps pages stable on laptops */
        html,
        body {
          overflow-x: hidden;
        }

        /* Helpful on desktops to avoid layout shifts when vertical scrollbar appears */
        @media (min-width: 1024px) {
          html {
            scrollbar-gutter: stable both-edges;
          }
        }

        /* -----------------------------------------
           Mobile / Tablet Top Bar
           ----------------------------------------- */
        .mobile-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 60px;
          background: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          padding: 0 20px;
        }

        .mobile-top-bar h1 {
          color: #2563eb;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .menu-toggle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border: none;
          cursor: pointer;
          color: #2563eb;
          font-size: 1.2rem;
        }

        /* -----------------------------------------
           Sidebar
           ----------------------------------------- */
        .sidebar {
          background: white;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          z-index: 200;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          overflow-y: auto;
          overflow-x: hidden; /* prevent any x overflow from nav items */
          will-change: transform;
        }

        /* ✅ Fixed, consistent desktop width to match lg:ml-60 pages */
        .desktop-sidebar {
          width: var(--sidebar-w);
        }

        /* Mobile drawer width */
        .mobile-sidebar {
          width: 260px;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          padding-top: 60px; /* fixes hidden Overview under mobile top bar */
        }

        .sidebar-open {
          transform: translateX(0);
        }

        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 15px;
        }

        .sidebar-header h1 {
          color: #2563eb;
          font-size: 1.5rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 0 15px 20px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 12px 15px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          white-space: nowrap;      /* keep items in one line */
          overflow: hidden;         /* no spill */
          text-overflow: ellipsis;  /* truncate long text safely */
        }

        /* Text always blue */
        .nav-link span {
          color: #2563eb;
        }

        .nav-link:hover,
        .nav-link.active {
          background: #f1f5f9; /* Gray background */
        }

        .nav-link svg,
        .nav-link i {
          font-size: 1.2rem;
          width: 24px;
          min-width: 24px;
          text-align: center;
        }

        /* Custom icon colors */
        .overview-icon {
          color: #2563eb;
        }
        .cars-icon {
          color: #8b5cf6;
        }
        .users-icon {
          color: #ec4899;
        }
        .sales-icon {
          color: #10b981;
        }
        .orders-icon {
          color: #f59e0b;
        }
        .blogs-icon {
          color: #6366f1;
        }

        /* Mobile Overlay */
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 150;
        }

        /* Hide mobile top bar on desktop */
        @media (min-width: 1024px) {
          .mobile-top-bar {
            display: none;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
