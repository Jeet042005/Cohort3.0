import { useForm } from "react-hook-form";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import { useContext } from "react";
import { MyStore } from "../context/MyContext";
import { useNavigate } from "react-router";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const navigate = useNavigate();

  const { registered, loggedInUser, setLoggedInUser } = useContext(MyStore);

  const onLogin = (data) => {
    let findUser = registered.find((user) => user.email === data.email);

    if (!findUser) {
      toast.warn("User not found. Please register first.");
      navigate("/register");
      reset();
      return;
    }

    if (findUser && findUser.password === data.password) {
      toast.success("Login Sucessfull.");
      setLoggedInUser(findUser);
      localStorage.setItem("LoggedInUser", JSON.stringify(data));
      navigate("/");
    } else {
      toast.error("Invalid email or password.");
    }

    reset();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>

          <p className="mt-2 text-sm text-gray-500">Login to your account</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onLogin)}>
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              {...register("email", {
                required: "Email is Required",
                pattern: {
                  value: "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/",
                  message: "Enter vaild Email",
                },
              })}
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3
                         text-gray-900 outline-none transition
                         focus:border-blue-500
                         focus:ring-2 focus:ring-blue-200"
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-700"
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
              className="w-full rounded-lg border border-gray-300 px-4 py-3
                         text-gray-900 outline-none transition
                         focus:border-blue-500
                         focus:ring-2 focus:ring-blue-200"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-3
                       font-semibold text-white transition
                       hover:bg-blue-700
                       focus:outline-none focus:ring-2
                       focus:ring-blue-300"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <span>Don't have an account? </span>

          <NavLink
            to={"/register"}
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Register
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Login;
