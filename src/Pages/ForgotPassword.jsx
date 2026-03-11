import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../../firebase.config';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Password reset email sent! Please check your inbox.');
      setEmail(''); 
    } catch (err) {
      console.error("Reset Password Error:", err.code);
      if (err.code === 'auth/user-not-found') {
        setError("We couldn't find an account with that email address.");
      } else if (err.code === 'auth/invalid-email') {
        setError("Please enter a valid email address.");
      } else {
        setError("Failed to reset password. Please try again later.");
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4 sm:px-6 lg:px-8 font-sans py-12">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-amber-100">
        
        
        <div className="text-center">
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900 tracking-tight">
            Reset <span className="text-orange-600">Password</span>
          </h2>
          <p className="mt-3 text-sm text-gray-500 font-medium leading-relaxed">
            Enter the email address associated with your account and we'll send you a link to reset your password.
          </p>
        </div>

        
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm font-bold text-center animate-pulse">
            {message}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm font-bold text-center">
            {error}
          </div>
        )}

        
        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email-address" className="block text-sm font-bold text-gray-700 mb-2">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
              placeholder="customer@example.com"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-full text-white transition-all duration-300 uppercase tracking-wide shadow-lg ${
                isLoading 
                  ? 'bg-orange-400 cursor-not-allowed' 
                  : 'bg-orange-600 hover:bg-orange-700 hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </div>
        </form>

        
        <div className="text-center mt-8 border-t border-amber-100 pt-6">
          <p className="text-sm text-gray-500 font-medium">
            Remembered your password?{' '}
            <Link to="/login" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">
              Back to Sign In
            </Link>
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default ForgotPassword;