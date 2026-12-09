import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      {/* Hero / Intro Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
          Who We Are
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          We build tools that empower creators to{" "}
          <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            shape the future.
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
          Driven by passion and built on solid design engineering principles, we
          craft software experiences that bridge the gap between imagination and
          execution.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="p-8 sm:p-10 rounded-2xl bg-gray-900/50 border border-gray-800/80 backdrop-blur-xl relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl mb-6">
              🎯
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              To democratize powerful web technology by delivering intuitive,
              high-performance, and beautifully designed digital tools
              accessible to teams and developers globally.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 sm:p-10 rounded-2xl bg-gray-900/50 border border-gray-800/80 backdrop-blur-xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl mb-6">
              🚀
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              A future where software development is seamless, visually
              captivating, and infinitely scalable, allowing innovators to focus
              purely on creativity.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Driven by core values
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            The principles that guide our day-to-day decisions and long-term
            vision.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Quality First",
              desc: "We never compromise on performance, security, or design aesthetic.",
              icon: "💎",
            },
            {
              title: "Continuous Innovation",
              desc: "Always experimenting and adopting cutting-edge web technologies.",
              icon: "💡",
            },
            {
              title: "Community Focused",
              desc: "Building with feedback, openness, and active developer support.",
              icon: "🌐",
            },
            {
              title: "User Experience",
              desc: "Prioritizing simplicity and intuitive workflows at every single step.",
              icon: "✨",
            },
          ].map((value, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gray-900/30 border border-gray-800/60 hover:border-indigo-500/30 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{value.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Meet the minds behind it
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            A passionate team dedicated to building world-class user interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Alex Morgan",
              role: "Founder & Lead Architect",
              avatar:
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
            },
            {
              name: "Sarah Chen",
              role: "Head of Product Design",
              avatar:
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400",
            },
            {
              name: "David Miller",
              role: "Senior Engineering Lead",
              avatar:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
            },
          ].map((member, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800/70 text-center hover:border-indigo-500/40 transition-all duration-300 group"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-indigo-500/30 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-white">{member.name}</h3>
              <p className="text-xs text-indigo-400 font-medium mt-1">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
