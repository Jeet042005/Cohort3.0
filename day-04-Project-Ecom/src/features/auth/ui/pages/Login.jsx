import React, { useState } from "react";
import {
  ShoppingBag,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router";
import { useAuth } from "../../hook/useAuth";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { register, handleSubmit, errors, loginForm } = useAuth();

  return (
    <div className="flex min-h-[calc(100vh-85px)] items-center justify-center bg-[#faf8f5] px-4 py-4 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_20px_60px_rgba(40,35,30,0.08)] lg:grid-cols-2">
        {/* Left Side - Welcome Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-orange-100 via-[#fff1e8] to-rose-100 p-8 xl:p-10 lg:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />

          <NavLink to="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-400 text-white shadow-lg shadow-orange-200/60">
              <ShoppingBag size={27} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
              Shop<span className="text-orange-500">Ease</span>
            </h1>
          </NavLink>

          {/* Main Content */}
          <div className="relative z-10  my-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-orange-600 shadow-sm">
              <Sparkles size={16} />
              Your everyday shopping destination
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-800">
              Shopping made
              <span className="mt-2 block text-orange-500">
                beautifully simple.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-600">
              Discover products you'll love, find your everyday essentials, and
              enjoy a shopping experience designed around you.
            </p>

            {/* Decorative Shopping Illustration */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white bg-white/80 shadow-lg shadow-orange-100/50">
                <ShoppingBag size={38} className="text-orange-500" />
              </div>

              <div>
                <p className="font-bold text-slate-800">Find your favorites</p>
                <p className="mt-1 text-sm text-slate-500">
                  A little something for everyone.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={18} className="text-orange-500" />A simple,
            delightful shopping experience.
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center px-6 py-6 sm:px-10 lg:px-12 lg:py-5">
          <div className="w-full max-w-md">
            {/* Mobile Brand */}
            <NavLink
              to="/"
              className="mb-10 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-400 text-white shadow-md shadow-orange-200/50">
                <ShoppingBag size={24} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
                Shop<span className="text-orange-500">Ease</span>
              </h1>
            </NavLink>

            {/* Heading */}
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                Welcome Back
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                Sign in to your
                <span className="block text-orange-500">account.</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your details below to continue shopping with ShopEase.
              </p>
            </div>

            <form onSubmit={handleSubmit(loginForm)} className="space-y-2">
              <div>
                <label
                  htmlFor="Username"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  UserName
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <Mail size={19} className="shrink-0 text-slate-400" />

                  <input
                    id="username"
                    {...register("username", {
                      required: "Email is required",
                    })}
                    type="text"
                    placeholder="Enter Username"
                    className="w-full bg-transparent py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                  {errors.username && (
                    <p className="text-xs text-red-500">
                      {errors.username.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <NavLink
                    to="/forgot-password"
                    className="text-xs font-semibold text-orange-500 transition hover:text-orange-600 sm:text-sm"
                  >
                    Forgot password?
                  </NavLink>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50/70 px-4 transition focus-within:border-orange-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <LockKeyhole size={19} className="shrink-0 text-slate-400" />

                  <div className="w-full">
                    <input
                      id="password"
                      {...register("password", {
                        required: "Enter the password first.",

                        // validate: {
                        //   minLength: (value) =>
                        //     value.length >= 8 ||
                        //     "Password must be at least 8 characters.",

                        //   uppercase: (value) =>
                        //     /[A-Z]/.test(value) ||
                        //     "Password must contain at least one uppercase letter.",

                        //   lowercase: (value) =>
                        //     /[a-z]/.test(value) ||
                        //     "Password must contain at least one lowercase letter.",

                        //   digit: (value) =>
                        //     /\d/.test(value) ||
                        //     "Password must contain at least one digit.",

                        //   special: (value) =>
                        //     /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                        //     "Password must contain at least one special character.",

                        //   noStartingSpace: (value) =>
                        //     /^\S/.test(value) ||
                        //     "Password cannot start with a space.",
                        // },
                      })}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full bg-transparent py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    />
                    {errors.password && (
                      <p className="text-sm text-red-500">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="shrink-0 text-slate-400 transition hover:text-orange-500"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-orange-500"
                />

                <label
                  htmlFor="remember"
                  className="cursor-pointer text-sm text-slate-600"
                >
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-400 to-rose-400 py-3 font-semibold text-white shadow-lg shadow-orange-200/50 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-200/60"
              >
                Sign In
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Register Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <NavLink
                to="/register"
                className="font-bold text-orange-500 transition hover:text-orange-600"
              >
                Create an account
              </NavLink>
            </p>

            {/* Back to Home */}
            <div className="mt-8 border-t border-stone-100 pt-6 text-center">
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

export default Login;
