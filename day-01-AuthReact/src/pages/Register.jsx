import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import { MyStore } from "../context/MyContext";
import { useNavigate } from "react-router";

const Register = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    getValues,
  } = useForm({ mode: "onChange" });

  const { registered, setRegister } = useContext(MyStore);
  const navigate = useNavigate();

  const onRegister = (data) => {
    toast.success("User Registered Successfully.");
    console.log(data);
    setRegister([...registered, data]);

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify([...registered, data]),
    );

    navigate("/login");
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 pt-13  pb-10">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>

          <p className="mt-1 text-sm text-gray-500">Register to get started</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(onRegister)}>
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Full Name
            </label>

            <input
              {...register("name", {
                required: "Name is required",
              })}
              id="name"
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5
                     text-gray-900 outline-none transition
                     focus:border-blue-500
                     focus:ring-2 focus:ring-blue-200"
            />

            {errors.name && (
              <p className=" text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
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
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5
                     text-gray-900 outline-none transition
                     focus:border-blue-500
                     focus:ring-2 focus:ring-blue-200"
            />

            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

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
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5
                     text-gray-900 outline-none transition
                     focus:border-blue-500
                     focus:ring-2 focus:ring-blue-200"
            />

            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>

            <input
              {...register("confirmPassword", {
                required: "Confirm the password first",

                validate: (value) =>
                  value === getValues("password") || "Passwords do not match.",
              })}
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5
                     text-gray-900 outline-none transition
                     focus:border-blue-500
                     focus:ring-2 focus:ring-blue-200"
            />

            {errors.confirmPassword && (
              <p className="text-xs text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5
                   font-semibold text-white transition
                   hover:bg-blue-700
                   focus:outline-none focus:ring-2
                   focus:ring-blue-300"
          >
            Register
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-gray-600">
          <span>Already have an account? </span>

          <NavLink
            to="/login"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Login
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Register;
