import React from 'react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-amber-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-amber-100">
        
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 border-b-2 border-amber-200 pb-4">
          Terms of <span className="text-orange-600">Service</span>
        </h1>

        <div className="space-y-6 text-gray-700 font-medium leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using The Coffee House website and ordering system, you accept and agree to be bound by the terms and provisions of this agreement.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. User Accounts</h2>
          <p>If you create an account on our website, you are responsible for maintaining the security of your account and password. You are fully responsible for all activities that occur under the account.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Orders and Payments</h2>
          <p>All orders are subject to availability. Prices for our products are subject to change without notice. We reserve the right to refuse or cancel your order if fraud or an unauthorized transaction is suspected.</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. We do so by posting and drawing attention to the updated terms on the site. Your decision to continue to visit and make use of the site after such changes have been made constitutes your formal acceptance of the new Terms of Service.</p>
        </div>

      </div>
    </div>
  );
};

export default TermsOfService;