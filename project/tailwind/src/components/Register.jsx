import React from "react";
import { useForm } from "react-hook-form";

const Register = () => {
  const {
    register,
    reset,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const onsubmit = (data) => {
    console.log(data);
    console.log(getValues("username"));
    reset();
  };

  return (
    <div className="w-full h-screen m-5 p-4">
      <h1 className="text-black font-bold text-2xl">Register Here: </h1>
      <form
        onSubmit={handleSubmit(onsubmit)}
        className="w-100 h-fit flex flex-col gap-3 p-5 bg-blue-200 rounded"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Name as per Aadhar: </label>
          <input
            {...register("username", {
              required: true,
              minLength: {
                value: 5,
                message: "Minimum 5 character required",
              },
              pattern: {
                value: /^\S/,
                message: "Initial spaces are not required."
              }
            })}
            type="text"
            id="name"
            placeholder="Enter you name"
            className="p-2 border-2 outline-0 rounded border-b-gray-950 bg-white "
          />
          {errors.username && (
            <p className="text-red-700">{errors.username.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email: </label>
          <input
            {...register("email", {
              required: true,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
            type="email"
            id="email"
            placeholder="Enter email"
            className="p-2 border-2 outline-0 border-b-gray-950 bg-white"
          />
          {errors.email && <p>{errors.email.message}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="pass">Password</label>

          <input
            {...register("password", {
              required: "Must enter password",
              // pattern: {
              //   value:
              //     /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              //   message: "Please meet the required password constraints.",
              // },
              validate: {
                letter: (value) =>
                  /[A-Z]/.test(value) ||
                  "Please enter atleat one uppercase character",

                digit: (value) =>
                  /\d/.test(value) || "Please enter atleast one digit.",

                special: (value) =>
                  /[@$!%*?&]/.test(value) ||
                  "Please enter at least one special character",

                length: (value) =>
                  value.length >= 8 || "Minimum length 8 requiered",
              },
            })}
            type="text"
            id="pass"
            placeholder="password"
            className="p-2 border-2 outline-0 border-b-gray-950 bg-white"
          />

          {errors.password && (
            <p className="text-red-600">{errors.password.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="confirm-pass">Confirm Password</label>
          <input
            {...register("confirm-pass", {
              required: "please confirm the password",
              validate: (value) =>
                value === getValues("password") || "password does not matches",
            })}
            type="text"
            id="confirm-pass"
            placeholder="Enter you name"
            className="p-2 border-2 outline-0 border-b-gray-950 bg-white"
          />
          {errors["confirm-pass"] && (
            <p className="text-red-600">{errors["confirm-pass"].message}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="mobile">Mobile : </label>
          <input
            {...register("mobile", {
              required: "Mobile Number is required.",
              minLength: {
                value: 10,
                message: "10 digit numbers are required.",
              },
              maxLength: {
                value: 10,
                message: "Not more than 10 digit.",
              },
            })}
            type="number"
            id="mobile"
            placeholder="Enter Phone Number"
            className="p-2 border-2 outline-0 border-b-gray-950 bg-white"
          />
          {errors["mobile"] && (
            <p className="text-red-600">{errors["mobile"].message}</p>
          )}
        </div>
        <button className="py-3 hover:shadow-xl hover:drop-shadow-violet-500 cursor-pointer bg-blue-600 text-white rounded-xl">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
