import { Link } from "react-router";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headset,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: "Quality Products",
      description:
        "Explore a variety of products selected to make your everyday shopping easier.",
    },
    {
      icon: Truck,
      title: "Convenient Shopping",
      description:
        "Browse your favorite products and enjoy a simple, smooth shopping experience.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Experience",
      description:
        "We aim to provide a safe and reliable shopping experience for every customer.",
    },
    {
      icon: Headset,
      title: "Customer First",
      description:
        "Your experience matters to us. We want shopping with ShopEase to feel effortless.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-orange-600 shadow-sm">
              <Sparkles size={16} />
              Get to know us
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Shopping made
              <span className="block text-orange-500">simple and better.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              Welcome to ShopEase, your online shopping destination. We want to
              make discovering and shopping for your favorite products simple,
              convenient, and enjoyable.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-orange-600"
              >
                Explore Products
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-full bg-orange-200/60 blur-2xl" />

            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
              alt="Modern retail shopping store"
              className="relative h-72 w-full rounded-3xl object-cover shadow-xl sm:h-96"
            />

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg sm:left-8">
              <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                <Heart size={24} />
              </div>

              <div>
                <p className="font-bold text-slate-900">Made for shoppers</p>
                <p className="text-sm text-slate-500">
                  Simple. Convenient. Enjoyable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Making everyday shopping easier
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            At ShopEase, we believe online shopping should be straightforward.
            Finding products, exploring different categories, and choosing what
            you need should be a comfortable experience. Our goal is to bring
            these things together in one simple and user-friendly platform.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Whether you are browsing for something useful or looking for
            something new, ShopEase is designed to help you explore products
            with ease.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Why ShopEase?
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A better way to shop
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              We focus on making your shopping journey simple and convenient.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-orange-50 p-3 text-orange-500">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto inline-flex rounded-2xl bg-orange-500 p-3 text-white">
              <Heart size={28} />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
              Our Mission
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-300">
              Our mission is to create a convenient online shopping experience
              where customers can explore products easily and shop with
              confidence. We want to keep improving ShopEase to make everyday
              shopping simpler.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
