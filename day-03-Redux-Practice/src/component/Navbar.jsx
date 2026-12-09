import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router";
import { logoutUser } from "../app/slice/loginSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const { isLoggedIn } = useSelector((store) => store.user);

  const linkClass = ({ isActive }) =>
    `font-medium transition ${
      isActive ? "text-blue-600" : "text-white hover:text-blue-600"
    }`;

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("LoggedInUser");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink
              to="/"
              className="text-xl font-bold tracking-wider text-indigo-400"
            >
              BrandLogo
            </NavLink>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="products" className={linkClass}>
              Products
            </NavLink>
            <NavLink to="dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              <NavLink
                to="login"
                className="px-4 py-2 text-sm font-medium hover:text-indigo-400 transition-colors duration-200"
              >
                Login
              </NavLink>
            ) : (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium hover:text-indigo-400 transition-colors duration-200 bg-red-600 rounded"
              >
                Logout
              </button>
            )}
            <NavLink
              to="register"
              className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors duration-200 shadow-sm"
            >
              Register
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger Icon */}
              {!isOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                /* Close Icon */
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden bg-gray-800 border-t border-gray-700"
          id="mobile-menu"
        >
          <div className="flex flex-col px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="products" className={linkClass}>
              Products
            </NavLink>
            <NavLink to="dashboard" className={linkClass}>
              DashBoard
            </NavLink>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-700 px-4 flex items-center justify-around space-x-3">
            <NavLink
              to="login"
              className="w-full text-center px-4 py-2 text-sm font-medium border border-gray-600 rounded-lg hover:bg-gray-700"
            >
              Login
            </NavLink>
            <NavLink
              to="register"
              className="w-full text-center px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow-sm"
            >
              Register
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
