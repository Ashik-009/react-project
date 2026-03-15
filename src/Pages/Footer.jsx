import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-amber-50 border-t border-amber-200 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
        
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              The <span className="text-orange-600">Coffee House</span>
            </h3>
            <p className="text-gray-600 font-medium leading-relaxed">
              Brewing the perfect cup and serving comfort in every bite. Your neighborhood spot for great conversations and exceptional flavors.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6 border-b-2 border-amber-300 inline-block pb-1">
              Explore
            </h4>
            <ul className="space-y-3 font-medium text-gray-600">
              <li>
                <Link to="/" className="hover:text-orange-600 transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/Allproducts" className="hover:text-orange-600 transition-colors duration-200">Our Products</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-600 transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/tablets" className="hover:text-orange-600 transition-colors duration-200">Tablets</Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6 border-b-2 border-amber-300 inline-block pb-1">
              Support
            </h4>
            <ul className="space-y-3 font-medium text-gray-600">
                <li>
                  <Link to="/FAQ" className="hover:text-orange-600 transition-colors duration-200">F A Q</Link>
                </li>
                <li>
                  <Link to="/Contact" className="hover:text-orange-600 transition-colors duration-200">Contact Us</Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-orange-600 transition-colors duration-200">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/Terms" className="hover:text-orange-600 transition-colors duration-200">Terms of Service</Link>
                </li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6 border-b-2 border-amber-300 inline-block pb-1">
              Stay Connected
            </h4>
            <div className="flex space-x-4 mb-6">
              
              <a href="#" className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-sm">
                <span className="font-bold">fb</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-sm">
                <span className="font-bold">ig</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-sm">
                <span className="font-bold">tw</span>
              </a>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              Join our mailing list for weekly specials and BOGO offers!
            </p>
          </div>

        </div>

        
        <div className="border-t border-amber-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
          <p>&copy; {new Date().getFullYear()} The Coffee House. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with passion.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;