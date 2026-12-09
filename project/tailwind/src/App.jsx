import { RiBookmarkLine, RiMailLine } from "@remixicon/react";
import Form from "./components/Form";
import Register from "./components/Register";

const App = () => {
  return (
    // <div className="flex flex-wrap gap-3 justify-evenly">
    //   <div className="w-80 bg-slate-50 rounded-xl p-3  flex  flex-col gap-1.5  ml-2 shadow-[0_0_10px_rgba(0,0,0,0.4)]  inset-shadow-2xs">
    //     <img
    //       className="w-full h-60 rounded-xl"
    //       src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO5dL-EVliC2pRNxVr-ZVXLoc6iLUCM07DoQ4mJZQwiw&s"
    //       alt=""
    //     />

    //     <h2 className="text-lg font-bold">Henry Romanoff</h2>

    //     <p className="text-sm text-gray-500">
    //       I'm a User interaction Designer who focuses on authority & emotional
    //       connections
    //     </p>

    //     <div className="flex justify-around ">
    //       <div className="border-r-2 border-black pr-10 ">
    //         <h2 className="text-xl font-bold">⭐ 4.8</h2>
    //         <p className="text-sm text-gray-500">Rating</p>
    //       </div>
    //       <div className="border-r-2 border-black pr-3 ">
    //         <h2 className="text-xl font-bold">$45k+</h2>
    //         <p className="text-sm text-gray-500">Earned</p>
    //       </div>
    //       <div>
    //         <h2 className="text-xl font-bold">$50/hr</h2>
    //         <p className="text-sm text-gray-500">Rate</p>
    //       </div>
    //     </div>
    //     <button className="w-full bg-black text-white px-6 py-3 hover:bg-black/80 rounded-[50px] ">
    //       <p className="text-sm text-mist-300">Get in Touch</p>
    //     </button>
    //   </div>
    <>
      <div className="flex flex-wrap gap-3 justify-evenly">
        <div className="w-80 rounded-xl p-3  flex flex-col gap-1.5  ml-2 shadow-[0_0_10px_rgba(0,0,0,0.4)]  inset-shadow-2xs relative ">
          <img
            className="w-full h-full rounded-xl object-cover"
            src="https://i.pinimg.com/736x/2b/cc/55/2bcc55b3291035c4e53afbaa5dd1ae83.jpg"
            alt=""
          />

          <div className="absolute flex flex-col p-6 justify-items-start top-[45%] gap-1.5 left-0">
            <h2 className="text-lg font-bold text-white">Henry Romanoff</h2>

            <p className="text-sm text-gray-300">
              I'm a User interaction Designer who focuses on authority &
              emotional connections
            </p>

            <div className="flex justify-around ">
              <div className="border-r-2 border-black pr-10 ">
                <h2 className="text-xl font-bold text-white">⭐ 4.8</h2>
                <p className="text-sm text-gray-300">Rating</p>
              </div>
              <div className="border-r-2 border-black pr-3 ">
                <h2 className="text-xl font-bold text-white">$45k+</h2>
                <p className="text-sm text-gray-300">Earned</p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">$50/hr</h2>
                <p className="text-sm text-gray-300">Rate</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <button className="w-full bg-mauve-200 text-black px-6 py-3 rounded-[50px] flex justify-center item-center gap-2 ">
                <RiMailLine />
                <p className="text-[1rem]">Get in Touch</p>
              </button>
              <button className="bg-gray-500 text-gray-300 px-6 py-1 rounded-[50px]">
                <RiBookmarkLine />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* <Form /> */}
      {/* <Register /> */}
    </>
  );
};

export default App;
