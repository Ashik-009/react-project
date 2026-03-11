import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React, { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase.config';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      console.log('Logged in user:', res.user);
      navigate('/'); 
    } catch (error) {
      console.error("Login Error:", error.code);
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        alert("Invalid email or password. Please try again.");
      } else {
        alert(error.message); 
      }
    }
  };

  const GoogleLogin = async () => {
    try {
      const Provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, Provider);
      console.log('Google User:', res.user);

      navigate('/'); 
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4 sm:px-6 lg:px-8 font-sans py-12">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-amber-100">
        
       
        <div className="text-center">
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900 tracking-tight">
            Welcome <span className="text-orange-600">Back</span>
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Sign in to access your account and past orders.
          </p>
        </div>

        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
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
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none relative block w-full px-4 py-3 bg-amber-50 border border-amber-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-200 shadow-inner"
                placeholder="••••••••"
              />
            </div>
          </div>

          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-amber-300 rounded bg-amber-50"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-gray-600">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <Link to="/ForgotPassword" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">
                Forgot your password?
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-full text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500 transition-all duration-300 uppercase tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Sign In
            </button>
          </div>

          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-amber-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500 font-medium">Or continue with</span>
            </div>
          </div>

          
          <div>
            <button
              type="button" 
              onClick={GoogleLogin}
              className="group relative w-full flex justify-center items-center gap-3 py-3.5 px-4 border-2 border-amber-100 text-sm font-bold rounded-full text-gray-700 bg-white hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500 transition-all duration-300 uppercase tracking-wide shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <FcGoogle className="text-2xl" /> 
              <span>Sign In with Google</span>
            </button>
          </div>
          
        </form>

        
        <div className="text-center mt-8 border-t border-amber-100 pt-6">
          <p className="text-sm text-gray-500 font-medium">
            Not a member yet?{' '}
            <Link to="/register" className="font-bold text-orange-600 hover:text-orange-700 transition duration-200">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;