import { onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { auth, db } from '../../firebase.config';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // THE FIX: Store the User ID safely in state to prevent Firebase race conditions
  const [userId, setUserId] = useState("guest"); 

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setUserId(user.uid); // Save their ID safely!

        // THE FIX: Safely check if they actually have a name before trying to split it
        let first = '';
        let last = '';
        
        if (user.displayName) {
          const nameParts = user.displayName.split(' ');
          first = nameParts[0] || '';
          last = nameParts.slice(1).join(' ') || '';
        }

        setFormData(prev => ({
          ...prev,
          firstName: first,
          lastName: last,
          email: user.email || ''
        }));
      } else {
        setIsLoggedIn(false);
        setUserId("guest");
      }
    });
    
    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true); 

    try {
      await addDoc(collection(db, "messages"), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.message,
        // THE FIX: Use the stable React state variable instead of calling Firebase directly here
        userId: userId, 
        createdAt: serverTimestamp() 
      });

      alert("Thanks for reaching out! We have received your message.");
      setFormData({ ...formData, message: '' }); 

    } catch (error) {
      console.error("Error sending message: ", error);
      alert("Oops! Something went wrong. Please try again.");
    }

    setIsSubmitting(false); 
  };

  return (
    <div className="min-h-screen bg-amber-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Get in <span className="text-orange-600">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 font-medium">
            We'd love to hear from you. Drop us a line or swing by for a cup!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl border border-amber-100 overflow-hidden">
          
          {/* Info Section */}
          <div className="w-full lg:w-2/5 bg-orange-600 p-10 text-white flex flex-col justify-center">
            <h2 className="text-3xl font-extrabold mb-6">Store Info</h2>
            <div className="space-y-6 font-medium text-orange-50">
              <div>
                <strong className="block text-white text-lg">Address:</strong>
                <p>123 Roast & Steam Blvd.<br/>Coffeeville, CA 90210</p>
              </div>
              <div>
                <strong className="block text-white text-lg">Hours:</strong>
                <p>Mon - Fri: 6:00 AM - 8:00 PM<br/>Sat - Sun: 7:30 AM - 9:00 PM</p>
              </div>
              <div>
                <strong className="block text-white text-lg">Contact:</strong>
                <p>hello@thecoffeehouse.com<br/>(555) 123-4567</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="w-full lg:w-3/5 p-10">
            
            {isLoggedIn && (
              <div className="mb-6 p-4 bg-amber-100 border border-amber-200 text-amber-800 rounded-xl text-sm font-bold">
                👋 Welcome back! We've pre-filled your contact details for you.
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="John" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Doe" required />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} readOnly={isLoggedIn} className={`w-full px-4 py-3 border border-amber-200 rounded-xl focus:outline-none ${isLoggedIn ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-amber-50 focus:ring-2 focus:ring-orange-500'}`} placeholder="john@example.com" required />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                <textarea rows="4" name="message" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none" placeholder="How can we help you?" required></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full font-bold py-4 rounded-full transition duration-300 shadow-lg ${isSubmitting ? 'bg-orange-400 cursor-not-allowed text-white' : 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-xl hover:-translate-y-0.5'}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;