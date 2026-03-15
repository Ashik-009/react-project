import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-amber-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-amber-100">
        
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 border-b-2 border-amber-200 pb-4">
          Privacy <span className="text-orange-600">Policy</span>
        </h1>

        <div className="space-y-6 text-gray-700 font-medium leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p>When you register for an account, place an order, or subscribe to our newsletter, we may collect personal information such as your name, email address, and payment details to ensure a seamless ordering experience.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Data</h2>
          <p>Your data is used strictly to process orders, improve our menu offerings, and communicate important updates or promotional offers (like our famous Buy 2 Get 1 Momo deals!). We do not sell your data to third parties.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Data Security</h2>
          <p>We use industry-standard encryption, powered by Google Firebase, to protect your personal information and ensure your authentication details remain secure.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us via our Contact page or email us directly at privacy@thecoffeehouse.com.</p>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;