import React from "react";
import { useAuth } from "../hooks/useAuth";
import { NavLink } from "react-router";

const Login = () => {
  const { register, handleSubmit, errors, loginForm } = useAuth();
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500 selection:text-white flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="w-full max-w-md p-8 sm:p-10 rounded-2xl bg-gray-900/50 border border-gray-800/80 backdrop-blur-xl shadow-2xl relative">
        <div className="text-center mb-8">
          <span className="text-xl font-bold tracking-wider text-indigo-400 inline-block mb-3">
            BrandLogo
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Please enter your details to sign in.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(loginForm)} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
              Email Address
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter valid Email Address",
                },
              })}
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors duration-200"
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Password
              </label>
              <a
                href="#forgot"
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Forgot password?
              </a>
            </div>
            <input
              {...register("password", {
                required: "Enter the password first.",

                validate: {
                  minLength: (value) =>
                    value.length >= 8 ||
                    "Password must be at least 8 characters.",

                  uppercase: (value) =>
                    /[A-Z]/.test(value) ||
                    "Password must contain at least one uppercase letter.",

                  lowercase: (value) =>
                    /[a-z]/.test(value) ||
                    "Password must contain at least one lowercase letter.",

                  digit: (value) =>
                    /\d/.test(value) ||
                    "Password must contain at least one digit.",

                  special: (value) =>
                    /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                    "Password must contain at least one special character.",

                  noStartingSpace: (value) =>
                    /^\S/.test(value) || "Password cannot start with a space.",
                },
              })}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors duration-200"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 rounded bg-gray-900 border-gray-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-gray-900"
            />
            <label htmlFor="remember" className="ml-2 text-sm text-gray-400">
              Remember for 30 days
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          Don't have an account
          <NavLink
            to={"/register"}
            className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors"
          >
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
