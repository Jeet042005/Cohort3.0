import { RiAsterisk } from "@remixicon/react";
import { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className=" h-screen flex justify-center items-center">
        <div className="w-4xl h-150 grid grid-cols-2 rounded-2xl p-3 shadow-2xl shadow-indigo-600 relative">
          <div className=" rounded-2xl overflow-hidden">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src="https://i.pinimg.com/1200x/b7/78/8e/b7788e21f8d3b0894a87fb3856ff3543.jpg"
              alt=""
            />

            <RiAsterisk className="absolute top-6 left-6 text-white font-bold" />

            <div className="absolute flex flex-col p-5 gap-3 bottom-10 left-6">
              <p className="text-white">You can easily</p>
              <h1 className="text-white text-2xl font-bold font-sans tracking-wide">
                Get access your personal <br />
                hub for clarity and <br /> procutivity
              </h1>
            </div>
          </div>
          <div className="p-15 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <RiAsterisk className=" text-2xl text-blue-600" />
              <h1 className="text-3xl font-bold font-sans ">
                Create an account
              </h1>
            </div>

            <p className="text-xs text-slate-500">
              Access your tasks, notes, and projects anytime,
              <br /> anywhere - and keep everything flowing in one place.
            </p>

            <div className="flex flex-col gap-1">
              <label className="font-bold" htmlFor="email">
                Your email
              </label>
              <input
                name="email"
                id="email"
                onChange={handleChange}
                className="p-1 rounded-sm border-2"
                type="text"
                placeholder="Enter your email"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-bold" htmlFor="password">
                Password
              </label>
              <input
                name="password"
                id="password"
                onChange={handleChange}
                className="p-1 rounded-sm border-2"
                type="password"
                placeholder="Enter Password"
              />
            </div>

            <button className="p-2 bg-blue-700  text-white rounded-sm cursor-pointer shadow-2xl  shadow-blue-700">
              Get Started
            </button>

            <hr />

            <div className="flex gap-1 justify-between">
              <button className="flex px-9 justify-center items-center py-2 bg-gray-400 rounded-lg">
                <img
                  className="w-4 h-4"
                  src="https://static.vecteezy.com/system/resources/previews/018/930/698/non_2x/facebook-logo-facebook-icon-transparent-free-png.png"
                  alt=""
                />
              </button>
              <button className="flex px-9 justify-center items-center py-2 bg-gray-400 rounded-lg">
                <img
                  className="w-4 h-4"
                  src="https://img.icons8.com/?size=512w&id=17949&format=png"
                  alt=""
                />
              </button>
              <button className="flex px-9 justify-center items-center py-2 bg-gray-400 rounded-lg">
                <img
                  className="w-4 h-4"
                  src="https://cdn-icons-png.flaticon.com/512/721/721335.png"
                  alt=""
                />
              </button>
            </div>

            <p className="text-sm text-slate-500 text-center">
              Don't have an account?{" "}
              <span className="text-blue-600">Sign up</span>
            </p>
          </div>
        </div>
      </div>

      <h1>{formData.email}</h1>
      <h1>{formData.password}</h1>
    </>
  );
};

export default Form;
