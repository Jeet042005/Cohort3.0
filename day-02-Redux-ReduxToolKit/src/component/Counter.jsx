import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../feature/counterSlice";

const Counter = () => {
  const count = useSelector((store) => store.counter.count);
  const dispatch = useDispatch();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-80 rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Counter</h1>

        <p className="mb-8 text-5xl font-bold text-blue-600">{count}</p>

        <div className="flex flex-col gap-3">
          <button
            className="rounded-lg bg-green-500 px-4 py-2 font-semibold text-white transition hover:bg-green-600"
            onClick={() => dispatch(increment())}
          >
            Increment (+)
          </button>

          <button
            className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white transition hover:bg-red-600"
            onClick={() => dispatch(decrement())}
          >
            Decrement (-)
          </button>

          <button
            className="rounded-lg bg-gray-700 px-4 py-2 font-semibold text-white transition hover:bg-gray-800"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
