import { Link } from "react-router";
import { ShoppingBag, Mail, ArrowRight } from "lucide-react";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-orange-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-4 inline-flex items-center gap-2">
              <div className="rounded-xl bg-orange-500 p-2 text-white">
                <ShoppingBag size={22} />
              </div>

              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Shop<span className="text-orange-500">Ease</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-6 text-slate-500">
              Discover products you'll love. Enjoy a simple, convenient, and
              delightful shopping experience with ShopEase.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-full bg-gray-100 p-2.5 text-black transition hover:bg-orange-500 hover:text-white"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-full bg-gray-100 p-2.5 text-black transition hover:bg-orange-500 hover:text-white"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="rounded-full bg-gray-100 p-2.5 text-black transition hover:bg-orange-500 hover:text-white"
              >
                <FaXTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-slate-500">
              <li>
                <Link to="/" className="transition hover:text-orange-500">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="transition hover:text-orange-500"
                >
                  Shop Products
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="transition hover:text-orange-500"
                >
                  My Wishlist
                </Link>
              </li>

              <li>
                <Link to="/cart" className="transition hover:text-orange-500">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm text-slate-500">
              <li>
                <Link to="/about" className="transition hover:text-orange-500">
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-orange-500"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/privacy-policy"
                  className="transition hover:text-orange-500"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/terms" className="transition hover:text-orange-500">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
              Stay Updated
            </h3>

            <p className="mb-4 text-sm leading-6 text-slate-500">
              Get updates about new arrivals and special offers.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center rounded-xl border border-slate-200 p-1.5 focus-within:border-orange-400"
            >
              <Mail size={18} className="ml-2 shrink-0 text-slate-400" />

              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full min-w-0 bg-transparent px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="rounded-lg bg-orange-500 p-2.5 text-white transition hover:bg-orange-600"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ShopEase. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made with <span className="text-orange-500">♥</span> for better
            shopping.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
