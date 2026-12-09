import React, { useState } from "react";
import { NavLink } from "react-router";
import { useContext } from "react";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { loggedInUser, setLoggedInUser } = useContext(MyStore);

  const linkClass = ({ isActive }) =>
    `font-medium transition ${
      isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
    }`;

  const handleLogout = () => {
    toast.error("Logged out successfully.");
    localStorage.removeItem("LoggedInUser");
    setLoggedInUser(null);
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white shadow-2xl shadow-gray-300">
      <div className="w-full px-6">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="text-2xl font-bold text-gray-900">
            My<span className="text-blue-600">Brand</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>

            <NavLink to="/services" className={linkClass}>
              Services
            </NavLink>

            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          </div>

          <div className="flex gap-2 justify-center items-center">
            <div className="hidden md:block">
              {loggedInUser ? (
                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700 cursor-pointer"
                >
                  Logout
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
                >
                  Login
                </NavLink>
              )}
            </div>
            <div className="hidden md:block">
              <NavLink
                to="/register"
                className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
              >
                Register
              </NavLink>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-gray-700"
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <NavLink
                to="/"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                About
              </NavLink>

              <NavLink
                to="/services"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Services
              </NavLink>

              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-fit rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-fit rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
              >
                Register
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
