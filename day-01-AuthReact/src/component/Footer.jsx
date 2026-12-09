import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-black text-gray-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">
            My<span className="text-blue-500">Brand</span>
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            Build your skills. Build your future.
          </p>
        </div>

        <p className="text-sm text-gray-400">
          © 2026 MyBrand. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
