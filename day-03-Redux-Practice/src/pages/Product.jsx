import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { isLoggedIn } = useSelector((store) => store.user);
  const navigate = useNavigate();

  const categories = ["All", "Developer Tools", "UI Kits", "Cloud Services"];

  const productsList = [
    {
      id: 1,
      name: "Nexus UI Kit Pro",
      category: "UI Kits",
      price: "$49",
      rating: "4.9",
      reviews: "(128)",
      desc: "An extensive collection of dark-themed Tailwind components and layout blocks designed for high-performance web apps.",
      badge: "Best Seller",
      icon: "⚡",
    },
    {
      id: 2,
      name: "DevSync CLI",
      category: "Developer Tools",
      price: "$29",
      rating: "4.8",
      reviews: "(94)",
      desc: "Blazing-fast command-line tool to sync your local environment variables and configurations securely across teams.",
      badge: "Popular",
      icon: "🛠️",
    },
    {
      id: 3,
      name: "CloudScale Core",
      category: "Cloud Services",
      price: "$99",
      rating: "5.0",
      reviews: "(210)",
      desc: "Enterprise-grade edge deployment and autoscaling infrastructure with zero configuration overhead.",
      badge: "New",
      icon: "☁️",
    },
    {
      id: 4,
      name: "Aura React Components",
      category: "UI Kits",
      price: "$39",
      rating: "4.7",
      reviews: "(76)",
      desc: "Accessible, fully customizable React components crafted specifically for modern SaaS products.",
      badge: "Trending",
      icon: "🎨",
    },
    {
      id: 5,
      name: "QueryPulse Analytics",
      category: "Developer Tools",
      price: "$59",
      rating: "4.9",
      reviews: "(112)",
      desc: "Real-time performance monitoring and error tracking dashboard designed for full-stack developers.",
      badge: "Advanced",
      icon: "📊",
    },
    {
      id: 6,
      name: "SecureAuth Engine",
      category: "Cloud Services",
      price: "$79",
      rating: "4.8",
      reviews: "(85)",
      desc: "Plug-and-play authentication workflow with multi-factor support, JWT management, and role-based access.",
      badge: "Essential",
      icon: "🔒",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? productsList
      : productsList.filter((p) => p.category === selectedCategory);

  const handleClick = () => {
    if (!isLoggedIn) {
      toast.error("Login First.");
      navigate("/login");
      return;
    }
    toast.success("Added to Cart.");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      {/* Hero / Intro Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
          Explore Ecosystem
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Tools built to scale <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            your workflow.
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
          Discover our suite of premium developer tools, UI libraries, and cloud
          services designed for modern engineering teams.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                selectedCategory === category
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/25"
                  : "bg-gray-900/50 border-gray-800 text-gray-400 hover:text-white hover:bg-gray-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group p-8 rounded-2xl bg-gray-900/40 border border-gray-800/80 hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between relative overflow-hidden backdrop-blur-xl"
            >
              <div>
                {/* Top Row: Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {product.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-800 border border-gray-700 text-indigo-300">
                    {product.badge}
                  </span>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {product.desc}
                </p>
              </div>

              <div>
                {/* Rating & Price Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-800/80 mb-6">
                  <div className="flex items-center space-x-1.5 text-xs text-gray-400">
                    <span className="text-amber-400 font-bold">
                      ★ {product.rating}
                    </span>
                    <span>{product.reviews}</span>
                  </div>
                  <span className="text-xl font-extrabold text-white">
                    {product.price}
                  </span>
                </div>

                {/* Action Button */}
                <button
                  className="w-full py-3 rounded-xl bg-gray-900 border border-gray-800 hover:bg-indigo-600 hover:border-indigo-500 text-white font-medium text-sm transition-all duration-300 shadow-sm"
                  onClick={handleClick}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
