import React from 'react';
import { Link } from 'react-router-dom'; // Imported Link for routing

const About = () => {
  return (
    <div className="bg-amber-50 font-sans min-h-screen pb-12">
      
      {/* Hero Section */}
      <div className="relative py-20 px-6 sm:px-12 lg:px-24 flex flex-col items-center text-center bg-white rounded-b-3xl shadow-md border-b border-amber-100 mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-orange-600 mb-6 uppercase">
          More Than Just A Coffee House
        </h1>
        <p className="max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed font-medium">
          We are a community dedicated to brewing the perfect cup and serving comfort in every bite. Whether you're grabbing your first morning espresso or sitting down for our signature chicken momos, this is your home.
        </p>
      </div>

      {/* Mission & Values */}
      <div className="py-12 px-6 sm:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto mb-16">
        
        {/* Mission Text */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-4 border-amber-300 inline-block w-max pb-2">
            Our Mission
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            To provide a welcoming, warm environment where great conversations meet exceptional flavors. We believe good food and great coffee are foundational to a great day, and our space is designed to help you relax, recharge, and connect.
          </p>
        </div>
        
        {/* Features Card */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-amber-100 transform transition duration-500 hover:shadow-2xl">
          <h3 className="text-2xl font-extrabold mb-6 text-gray-900">
            Why <span className="text-orange-600">Choose Us?</span>
          </h3>
          <ul className="space-y-5 text-gray-700 font-medium">
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl font-bold">✓</span>
              Artisanal, freshly roasted coffee blends.
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl font-bold">✓</span>
              Handcrafted signature chicken momos made daily.
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl font-bold">✓</span>
              A supportive, welcoming community atmosphere.
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl font-bold">✓</span>
              Exclusive member perks like our Buy 2 Get 1 promotions.
            </li>
          </ul>
        </div>
      </div>

      {/* Call to Action Banner */}
      <div className="max-w-5xl mx-auto py-16 px-8 text-center bg-orange-600 rounded-3xl shadow-2xl sm:mx-6 lg:mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">
          Ready to taste the difference?
        </h2>
        {/* Swapped <button> for <Link> */}
        <Link 
          to="/register" 
          className="inline-block bg-white text-orange-600 font-bold text-lg py-4 px-10 rounded-full hover:bg-amber-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          Create an Account
        </Link>
      </div>
      
    </div>
  );
};

export default About;