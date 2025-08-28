import React, { useState } from "react";
import { Menu, X } from "lucide-react";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Mock Link component for demo (replace with your actual Link component)
  const Link = ({ to, children, className, onClick }) => (
    <a href={to} className={className} onClick={onClick}>
      {children}
    </a>
  );

  return (
    <nav className="w-full bg-white">
      <div className="w-full flex items-center justify-between mb-5 lg:px-0 px-5 py-3">
        {/* Brand Logo */}
        <div className="brandlogo flex-shrink-0">
          <img
            src="src/assets/BrandLogo.png"
            className="h-10 w-20 object-contain"
            alt="Brand Logo"
          />
        </div>

        {/* Desktop Navigation */}
        <ul className="lg:flex gap-10 hidden items-center">
          <li>
            <Link
              className="hover:text-purple-700 hover:duration-200 hover:font-bold transition-all"
              to="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="hover:text-purple-700 hover:duration-200 hover:font-bold transition-all"
              to="/about"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className="hover:text-purple-700 hover:duration-200 hover:font-bold transition-all"
              to="/Product"
            >
              Product
            </Link>
          </li>
          <li>
            <Link to="/login" className="cursor-pointer">
              <button className="bg-sky-300 hover:bg-sky-400 w-24 h-8 rounded-full cursor-pointer transition-colors duration-200">
                Login
              </button>
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-5 py-3 space-y-4 bg-gray-50 border-t">
          <li>
            <Link
              className="block py-2 px-3 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-all duration-200"
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="block py-2 px-3 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-all duration-200"
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className="block py-2 px-3 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-all duration-200"
              to="/Product"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Product
            </Link>
          </li>
          <li className="pt-2">
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
              <button className="w-full bg-sky-300 hover:bg-sky-400 py-2 px-4 rounded-full transition-colors duration-200">
                Login
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
