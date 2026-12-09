import React, { useEffect } from "react";
import {
  ShoppingBag,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  Package,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import { useNavbar } from "../../hook/useNavbar";

const Navbar = () => {
  const {
    data: getProductCateory,
    cartCount,
    wishlistCount,
    handleCategories,
    navLinks,
    menuOpen,
    setMenuOpen,
    search,
    setSearch,
    navigate,
  } = useNavbar();

  const { user } = useSelector((store) => store.user);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      if (search.trim()) {
        navigate(`/products?search=${search.trim()}`);
      } else {
        navigate("/products");
      }
    }, 500);

    return () => {
      clearTimeout(timeOut);
    };
  }, [search, navigate]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#faf8f5]">
      <nav className="flex w-full items-center justify-between gap-5 border-b border-stone-100 bg-white px-5 py-3 shadow-sm sm:px-6 lg:px-8">
        <NavLink to={"/"} className="flex shrink-0 items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-300 to-rose-400 text-white shadow-md shadow-orange-200/50">
            <ShoppingBag size={27} strokeWidth={2.2} />
          </div>

          <div className="block">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
              Shop<span className="text-orange-500">Ease</span>
            </h1>

            <p className="hidden text-xs tracking-wide text-slate-500 sm:block">
              Shop More, Live Better
            </p>
          </div>
        </NavLink>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link, index) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${isActive ? "bg-orange-100/80 text-slate-900" : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="relative">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 transition-all duration-200 hover:border-orange-400 hover:bg-orange-50 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100">
            <select
              defaultValue=""
              onChange={handleCategories}
              className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-slate-700 outline-none"
              aria-label="Select a product category"
            >
              <option value="">Categories</option>

              {getProductCateory?.data.map((category) => (
                <option key={category.slug} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none shrink-0 text-slate-500"
            />
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden max-w-xs flex-1 items-center gap-3 rounded-full border border-stone-200 bg-stone-50/80 px-4 py-3 transition focus-within:border-orange-300 focus-within:ring-4 focus-within:ring-orange-100 md:flex">
          <Search size={19} className="shrink-0 text-slate-500" />
          <input
            type="search"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <NavLink
            to="/wishlist"
            aria-label="Wishlist"
            className={({ isActive }) =>
              `relative rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${isActive ? "bg-orange-100/80 text-slate-900" : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"}`
            }
          >
            <Heart size={25} strokeWidth={1.8} />

            {wishlistCount > 0 && user && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            aria-label="Shopping cart"
            className={({ isActive }) =>
              `relative rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${isActive ? "bg-orange-100/80 text-slate-900" : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"}`
            }
          >
            <ShoppingCart size={25} strokeWidth={1.8} />

            {cartCount > 0 && user && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-rose-400 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* Profile */}
          {user && (
            <NavLink
              to="/profile"
              aria-label="Profile"
              className="hidden rounded-full p-2.5 text-slate-700 transition hover:bg-orange-50 hover:text-orange-500 sm:block"
            >
              <UserRound size={25} strokeWidth={1.8} />
            </NavLink>
          )}
          {/* User Dropdown - Desktop */}
          {/* Authentication - Desktop */}
          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <button className="flex items-center gap-2 rounded-full bg-stone-100 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 text-white">
                  <UserRound size={16} />
                </span>
                Hi, {user.firstName}
                <ChevronDown size={15} />
              </button>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="rounded-full bg-gradient-to-r from-orange-400 to-rose-400 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-200/50 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-xl bg-orange-50 p-2.5 text-slate-700 transition hover:bg-orange-100 xl:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>
      {/* Mobile Search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log("Search:", search);
        }}
        className="flex w-full items-center gap-3 border-t border-stone-100 bg-white px-5 py-3 md:hidden"
      >
        <Search size={19} className="text-slate-500" />

        <input
          type="search"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </form>
      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="mx-auto mt-3 max-w-[1500px] rounded-2xl border border-white bg-white p-4 shadow-xl xl:hidden">
          <div className="mb-4 flex items-center gap-3 border-b border-stone-100 px-2 pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <UserRound size={23} />
            </div>

            <div>
              <p className="font-semibold text-slate-800">
                Welcome to ShopEase
              </p>
              <a
                href="/profile"
                className="text-sm text-slate-500 hover:text-orange-500"
              >
                View Profile
              </a>
            </div>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  <Icon size={20} />
                  {link.name}
                </a>
              );
            })}

            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-600">
              <Package size={20} />
              Categories
              <ChevronDown size={16} className="ml-auto" />
            </button>

            <a
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <ShoppingCart size={20} />
              My Cart
              <span className="ml-auto rounded-full bg-orange-100 px-2 py-1 text-xs font-semibold text-orange-600">
                {cartCount}
              </span>
            </a>

            <a
              href="/orders"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <Package size={20} />
              My Orders
            </a>

            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-rose-500 transition hover:bg-rose-50">
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
