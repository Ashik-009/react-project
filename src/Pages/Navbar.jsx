import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../images/logo.png";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-12 py-4 bg-amber-50 shadow-sm border-b border-amber-200 font-sans">
      
      
      <Link to="/" className="flex items-center transition-transform hover:scale-105 duration-300">
        <img src={logo} alt="Logo" className="w-16 sm:w-20 h-auto" />
      </Link>

      
      <div className="hidden md:flex items-center space-x-10 font-bold text-gray-700">
        <Link to="/" className="hover:text-orange-600 transition-colors duration-200">
          Home
        </Link>
        <Link to="/Tablets" className="hover:text-orange-600 transition-colors duration-200">
          Tablets
        </Link>
        <Link to="/About" className="hover:text-orange-600 transition-colors duration-200">
          About
        </Link>
      </div>

      
      <div className="flex items-center space-x-6 font-bold">
        <Link 
          to="/Login" 
          className="text-gray-700 hover:text-orange-600 transition-colors duration-200"
        >
          Sign In
        </Link>
        <Link 
          to="/Register" 
          className="bg-orange-600 text-white px-6 py-2.5 rounded-full hover:bg-orange-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
        >
          Register
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;