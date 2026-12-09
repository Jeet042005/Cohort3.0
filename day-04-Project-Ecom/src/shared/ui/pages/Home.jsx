import React from "react";
import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";

const Home = () => {
  const categories = [
    {
      name: "Beauty",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
    },
    {
      name: "Fragrances",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    },
    {
      name: "Furniture",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    },
    {
      name: "Groceries",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400",
    },
  ];

  return (
    <main className="bg-white text-stone-900">
      {/* Hero Section */}{" "}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-20">
        {" "}
        <div>
          {" "}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600">
            {" "}
            <Sparkles size={16} />
            Discover something you love{" "}
          </div>
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Shopping made
            <span className="text-orange-500"> simple.</span>
          </h1>
          <p className="mt-5 max-w-md leading-7 text-stone-500">
            Explore your favorite products, discover new essentials, and find
            everything you need in one place.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 font-medium text-white transition hover:bg-orange-500"
          >
            Shop Now
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl bg-orange-100/70 blur-2xl" />

          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900&auto=format&fit=crop&q=80"
            alt="Discover your favorite products"
            className="relative h-72 w-full rounded-3xl object-cover sm:h-96"
          />
        </div>
      </section>
      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Shop by Category</h2>
            <p className="mt-2 text-sm text-stone-500">
              Find exactly what you're looking for.
            </p>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${category.name.toLowerCase()}`}
              className="group overflow-hidden rounded-2xl bg-stone-50"
            >
              <div className="h-36 overflow-hidden sm:h-48">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between p-4">
                <h3 className="font-semibold">{category.name}</h3>
                <ArrowRight
                  size={17}
                  className="text-stone-400 transition group-hover:text-orange-500"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* Bottom Banner */}
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-8 md:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-orange-50 p-8 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to find your favorites?
            </h2>
            <p className="mt-2 text-stone-500">
              Explore our collection and discover something new.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
