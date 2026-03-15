import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../../firebase.config'; // Import Firebase!
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice'; // Import clearCart!

const OrderPage = () => {
  const cartItems = useSelector((state) => state.cart?.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Loading state for the checkout button
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cartItems.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 1)), 0);
  const tax = subtotal * 0.08; 
  const grandTotal = subtotal + tax;

  // THE CHECKOUT FUNCTION
  const handleCheckout = async () => {
    // 1. Check if they are logged in
    const user = auth.currentUser;
    if (!user) {
      alert("Please sign in or create an account to place your order!");
      navigate('/login');
      return;
    }

    setIsCheckingOut(true);

    try {
      // 2. Send the entire order to the "orders" collection in Firestore
      await addDoc(collection(db, "orders"), {
        userId: user.uid,              // Ties the order to this specific user!
        customerEmail: user.email,
        items: cartItems,              // Saves the exact items they bought
        subtotal: Number(subtotal.toFixed(2)),
        tax: Number(tax.toFixed(2)),
        grandTotal: Number(grandTotal.toFixed(2)),
        status: "preparing",           // You can use this later for an Admin dashboard!
        createdAt: serverTimestamp()   // Official Firebase time stamp
      });

      // 3. Clear the cart, show a success message, and send them to the Dashboard
      dispatch(clearCart());
      alert("Order placed successfully! We are preparing it now.");
      navigate('/dashboard');

    } catch (error) {
      console.error("Checkout Error: ", error);
      alert("Something went wrong with your order. Please try again.");
    }

    setIsCheckingOut(false);
  };

  return (
    <div className="min-h-screen bg-amber-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Your <span className="text-orange-600">Order</span>
          </h1>
          <p className="mt-2 text-lg text-gray-600 font-medium">
            Review your items before proceeding to checkout.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          <div className="w-full lg:w-2/3 space-y-6">
            {cartItems.length === 0 ? (
              
              <div className="bg-white p-10 rounded-3xl shadow-lg border border-amber-100 text-center">
                <p className="text-xl text-gray-500 font-medium mb-6">Your cart is currently empty.</p>
                <Link to="/" className="inline-block bg-orange-600 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-700 transition duration-300 shadow-md">
                  Explore Menu
                </Link>
              </div>

            ) : (
              
              cartItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-3xl shadow-lg border border-amber-100 transform transition duration-300 hover:shadow-xl">
                  
                  <img src={item.images?.[0]} alt={item.title} className="w-32 h-32 object-cover rounded-2xl shadow-sm border-2 border-amber-50" />
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-2xl font-black text-orange-600 mb-4">${item.price?.toFixed(2)}</p>
                    
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                      
                      <div className="flex items-center border-2 border-amber-200 rounded-full bg-amber-50 px-3 py-1">
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}
                          className="text-amber-700 hover:text-orange-600 font-bold text-xl px-2 focus:outline-none"
                        >−</button>
                        <span className="text-lg font-bold text-gray-800 mx-3 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                          className="text-amber-700 hover:text-orange-600 font-bold text-xl px-2 focus:outline-none"
                        >+</button>
                      </div>

                      <button 
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-sm font-bold text-gray-400 hover:text-red-500 transition-colors underline decoration-2 underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-amber-100 sticky top-24">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6 border-b-2 border-amber-200 pb-4">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600 text-lg font-medium">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-lg font-medium">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-amber-200 pt-4 mt-4 flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-black text-orange-600">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* UPDATED BUTTON: Now calls handleCheckout when clicked */}
              <button 
                onClick={handleCheckout}
                disabled={cartItems.length === 0 || isCheckingOut}
                className={`w-full py-4 px-6 rounded-full text-lg font-bold uppercase tracking-wide transition-all duration-300 shadow-lg ${
                  cartItems.length === 0 
                    ? 'bg-amber-200 text-amber-500 cursor-not-allowed' 
                    : isCheckingOut 
                      ? 'bg-orange-400 cursor-wait text-white'
                      : 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-xl hover:-translate-y-0.5'
                }`}
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>

              <div className="mt-6 text-center">
                <Link to="/" className="text-orange-600 hover:text-orange-700 font-bold transition-colors">
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderPage;