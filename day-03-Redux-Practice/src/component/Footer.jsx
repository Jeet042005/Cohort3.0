import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800/60">
          {/* Brand Info (Spans 2 columns on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-2xl font-bold tracking-wider text-indigo-400">
              BrandLogo
            </span>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Empowering creators and developers with next-generation web
              experiences. Designed with elegance, performance, and flexibility
              in mind.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              {[
                { name: "Twitter", icon: "🐦", href: "#" },
                { name: "GitHub", icon: "💻", href: "#" },
                { name: "LinkedIn", icon: "💼", href: "#" },
                { name: "Discord", icon: "💬", href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-indigo-500/50 hover:text-white transition-all duration-200"
                  aria-label={social.name}
                >
                  <span className="text-base">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Home", "About Us", "Products", "Features", "Pricing"].map(
                (item, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "")}`}
                      className="hover:text-indigo-400 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                "Documentation",
                "API Reference",
                "Guides",
                "Blog",
                "Support",
              ].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "")}`}
                    className="hover:text-indigo-400 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
              Stay Updated
            </h3>
            <p className="text-sm text-gray-400">
              Subscribe to get the latest updates and product announcements.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors duration-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all duration-200 shadow-md shadow-indigo-600/20"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {new Date().getFullYear()} BrandLogo, Inc. All rights reserved.
          </p>

          <div className="flex space-x-6">
            <a
              href="#privacy"
              className="hover:text-gray-400 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="hover:text-gray-400 transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#cookies"
              className="hover:text-gray-400 transition-colors duration-200"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
