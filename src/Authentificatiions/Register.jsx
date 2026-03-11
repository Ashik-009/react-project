import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React, { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase.config';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!"); 
      return; 
    }
    
    try {
      const res = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      
      alert("Registered Successfully");
      console.log('Firebase User:', res.user);
    
      setFormData({
        firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
      });

      navigate('/login');
      
    } catch (error) {
      console.error("Firebase Auth Error:", error.message);
      alert(error.message); 
    }
  };
  
  const GoogleRegister = async () => {
    try {
      const Provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, Provider);
      alert("Successfully Registered with Google");
      console.log(res);

      navigate('/'); 

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4 sm:px-6 lg:px-8 py-12 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-amber-100">
        
        
        <div className="text-center">
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900 tracking-tight">
            Join the <span className="text-orange-600">Family</span>
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Sign up to start ordering your favorites today.
          </p>
        </div>

        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                  placeholder="John"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                  placeholder="Doe"
                />
              </div>
            </div>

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
                value={formData.email}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                placeholder="customer@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center mt-2">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-amber-300 rounded bg-amber-50"
            />
            <label htmlFor="terms" className="ml-2 block text-sm font-medium text-gray-600">
              I agree to the <a href="#" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">Terms of Service</a> and <a href="#" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">Privacy Policy</a>
            </label>
          </div>

          
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-full text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500 transition-all duration-300 uppercase tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Create Account
            </button>
          </div>
          
         
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-amber-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500 font-medium">Or continue</span>
            </div>
          </div>

         
          <div>
            <button
              type="button" 
              onClick={GoogleRegister}
              className="group relative w-full flex justify-center items-center gap-3 py-3.5 px-4 border-2 border-amber-100 text-sm font-bold rounded-full text-gray-700 bg-white hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500 transition-all duration-300 uppercase tracking-wide shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <FcGoogle className="text-2xl" /> 
              <span>Register with Google</span>
            </button>
          </div>
          
        </form>

        
        <div className="text-center mt-8 border-t border-amber-100 pt-6">
          <p className="text-sm text-gray-500 font-medium">
            Already a member?{' '}
            <Link to="/login" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;