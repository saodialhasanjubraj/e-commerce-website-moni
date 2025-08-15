import React from "react";
import { Link } from "react-router";
function Header() {
  return (
    <div className="w-full flex items-center justify-between mb-5 lg:px-0 px-5">
      <div className="brandlogo">
        <h1 className="text-purple-900 font-bold">Brand Name</h1>
      </div>
      <ul className="lg:flex gap-10 hidden">
        <li>
          <Link
            className="hover:text-purple-700 hover:duration-200 hover:font-bold"
            to="/"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            className="hover:text-purple-700 hover:duration-200 hover:font-bold"
            to="/about"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            className="hover:text-purple-700 hover:duration-200 hover:font-bold"
            to="/Product"
          >
            Product
          </Link>
        </li>
        <div className="login-button">
          <button className="bg-sky-300 w-24 h-8.5 rounded-full">login</button>
        </div>
      </ul>

      <div className="responsive-nav-icon lg:hidden hover:cursor-pointer">
        <i class="fa-solid fa-bars"></i>
      </div>
    </div>
  );
}

export default Header;
