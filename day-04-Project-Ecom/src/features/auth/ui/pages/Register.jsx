import React, { useState } from "react";
import {
  ShoppingBag,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-85px)] items-center justify-center bg-[#faf8f5] px-4 py-5 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_20px_60px_rgba(40,35,30,0.08)] lg:grid-cols-2">
        {/* Left Side - Welcome Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-orange-100 via-[#fff1e8] to-rose-100 p-8 lg:flex xl:p-10">
          {/* Decorative Background */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />

          {/* Brand */}
          <NavLink to="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-400 text-white shadow-lg shadow-orange-200/60">
              <ShoppingBag size={27} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
              Shop<span className="text-orange-500">Ease</span>
            </h1>
          </NavLink>

          {/* Main Content */}
          <div className="relative z-10 my-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-orange-600 shadow-sm">
              <Sparkles size={16} />
              Join the ShopEase family
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-800">
              Your next
              <span className="mt-1 block text-orange-500">favorite thing</span>
              is waiting.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600 xl:text-base">
              Create your account and discover products you'll love. Enjoy a
              simple, delightful shopping experience with ShopEase.
            </p>

            {/* Highlight Card */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/80 bg-white/60 p-4 backdrop-blur-sm">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm">
                <ShoppingBag size={29} />
              </div>

              <div>
                <p className="font-bold text-slate-800">
                  Your shopping journey starts here
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Discover. Choose. Enjoy.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={18} className="text-orange-500" />A shopping
            experience made for you.
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="flex items-center justify-center px-6 py-7 sm:px-10 lg:px-12 lg:py-5">
          <div className="w-full max-w-md">
            {/* Mobile Brand */}
            <NavLink
              to="/"
              className="mb-6 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-400 text-white shadow-md shadow-orange-200/50">
                <ShoppingBag size={23} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
                Shop<span className="text-orange-500">Ease</span>
              </h1>
            </NavLink>

            {/* Heading */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-500 sm:text-sm">
                Get Started
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-800">
                Create your
                <span className="text-orange-500"> account.</span>
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill in your details to become a part of ShopEase.
              </p>
            </div>

            {/* Registration Form - UI Only */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <UserRound size={18} className="shrink-0 text-slate-400" />

                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <Mail size={18} className="shrink-0 text-slate-400" />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <LockKeyhole size={18} className="shrink-0 text-slate-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="shrink-0 text-slate-400 transition hover:text-orange-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Confirm Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <LockKeyhole size={18} className="shrink-0 text-slate-400" />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="shrink-0 text-slate-400 transition hover:text-orange-500"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-rose-400 py-3.5 font-semibold text-white shadow-lg shadow-orange-200/50 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-200/60"
              >
                Create Account
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-5 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="font-bold text-orange-500 transition hover:text-orange-600"
              >
                Sign In
              </NavLink>
            </p>

            {/* Back to Home */}
            <div className="mt-4 border-t border-stone-100 pt-4 text-center">
              <NavLink
                to="/"
                className="text-sm font-medium text-slate-500 transition hover:text-orange-500"
              >
                ← Back to Home
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
