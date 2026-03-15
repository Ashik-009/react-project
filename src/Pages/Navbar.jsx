import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth'; // 1. Import Auth listener
import { auth } from '../../firebase.config'; // 2. Import your auth config
import logo from "../images/logo.png";

const Navbar = () => {
  // Redux Cart State
  const cartItems = useSelector((state) => state.cart?.items || []);
  const totalItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

  // 3. Set up state to track the user
  const [user, setUser] = useState(null);

  // 4. Listen for log in / log out events
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Will be 'null' if logged out, or an object if logged in
    });
    
    // Cleanup the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  // Quick helper to get their first initial for the avatar
  const userInitial = user?.displayName ? user.displayName.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-12 py-4 bg-amber-50 shadow-sm border-b border-amber-200 font-sans">
      
      {/* Logo Section */}
      <Link to="/" className="flex items-center transition-transform hover:scale-105 duration-300">
        <img src={logo} alt="Logo" className="w-16 sm:w-20 h-auto" />
      </Link>

      {/* Main Navigation Links */}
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

      {/* Auth Actions & Cart */}
      <div className="flex items-center space-x-5 sm:space-x-6 font-bold">
        
        {/* Cart Link with Notification Badge */}
        <Link to="/order" className="relative text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 flex items-center justify-center h-5 w-5 bg-orange-600 text-white text-xs font-black rounded-full shadow-md transform scale-100 transition-transform">
              {totalItems}
            </span>
          )}
        </Link>

        {/* 5. CONDITIONAL RENDERING FOR AUTHENTICATION */}
        {user ? (
          
          /* Show this if the user IS logged in */
          <Link 
            to="/dashboard" 
            className="flex items-center gap-3 bg-white border-2 border-amber-200 px-4 py-2 rounded-full hover:border-orange-500 hover:shadow-md transition-all duration-300 group"
          >
            {/* Little Avatar Circle */}
            <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center text-sm font-black group-hover:bg-orange-700 transition-colors">
              {userInitial}
            </div>
            <span className="text-gray-700 font-bold hidden sm:block group-hover:text-orange-600 transition-colors">
              My Profile
            </span>
          </Link>

        ) : (
          
          /* Show this if the user IS NOT logged in */
          <>
            <Link 
              to="/Login" 
              className="text-gray-700 hover:text-orange-600 transition-colors duration-200 hidden sm:block"
            >
              Sign In
            </Link>
            <Link 
              to="/Register" 
              className="bg-orange-600 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full hover:bg-orange-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm sm:text-base"
            >
              Register
            </Link>
          </>

        )}

      </div>
    </nav>
  );
};

export default Navbar;