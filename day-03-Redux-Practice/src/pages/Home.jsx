import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-indigo-500/20 via-purple-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
          Next-Generation Platform
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Build stunning web experiences <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            without limits.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
          Empowering developers and creators to design, ship, and scale sleek
          modern web applications faster than ever before.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#explore"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5"
          >
            Get Started Free
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-800 text-gray-300 hover:text-white font-medium transition-all duration-300 backdrop-blur-sm"
          >
            View Demo →
          </a>
        </div>
      </section>

      {/* Metrics / Stats Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl">
          {[
            { metric: "99.9%", label: "Uptime Guaranteed" },
            { metric: "10x", label: "Faster Deployment" },
            { metric: "120k+", label: "Active Developers" },
            { metric: "< 50ms", label: "Global Latency" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {stat.metric}
              </p>
              <p className="text-sm text-gray-400 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Everything you need to succeed
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Crafted with perfection to ensure effortless development and
            exceptional visual aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Lightning Fast",
              desc: "Optimized for speed and high performance out of the box with zero heavy overhead.",
              icon: "⚡",
            },
            {
              title: "Responsive by Default",
              desc: "Looks breathtaking on every device from mobile screens to ultrawide monitors.",
              icon: "📱",
            },
            {
              title: "Developer First",
              desc: "Intuitive API surface designed with clean architecture and modern developer tooling.",
              icon: "🛠️",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-gray-900/50 border border-gray-800/60 hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-900/50 via-purple-900/30 to-gray-900 border border-indigo-500/20 p-10 sm:p-16 overflow-hidden text-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Ready to elevate your project?
            </h2>
            <p className="mt-4 text-gray-300 text-base sm:text-lg">
              Join thousands of creators who are already building modern web
              applications today.
            </p>
            <button className="mt-8 px-8 py-3.5 rounded-xl bg-white text-gray-950 font-semibold hover:bg-gray-100 transition-all duration-200 shadow-xl hover:scale-105">
              Get Started Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
