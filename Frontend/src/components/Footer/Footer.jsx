import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Logo & Social */}
        <div className="flex flex-col justify-between">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-wide">
              Blog<span className="text-blue-500">App</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            &copy; 2023 DevUI. All Rights Reserved.
          </p>
          <div className="flex gap-3">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
              <a
                key={i}
                href="/"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition-colors duration-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
            Company
          </h3>
          <ul className="space-y-3">
            {["Features", "Pricing", "Affiliate Program", "Press Kit"].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-white transition-colors duration-300">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
            Support
          </h3>
          <ul className="space-y-3">
            {["Account", "Help", "Contact Us", "Customer Support"].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-white transition-colors duration-300">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
            Legals
          </h3>
          <ul className="space-y-3">
            {["Terms & Conditions", "Privacy Policy", "Licensing"].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-white transition-colors duration-300">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-800 border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        Built with ❤️ using React & Tailwind CSS
      </div>
    </footer>
  );
}

export default Footer;
