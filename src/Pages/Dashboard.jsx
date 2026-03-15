import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore'; // Imported Firestore database tools
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../../firebase.config'; // Imported your db config!
import { addToCart } from '../redux/cartSlice';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // New States to hold real database data
  const [pastOrders, setPastOrders] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);

  const pointsToFreeItem = 500;
  const progressPercentage = Math.min((loyaltyPoints / pointsToFreeItem) * 100, 100); // Caps at 100%

  // Function to pull the user's real orders from Firestore
  const fetchUserOrders = async (uid) => {
    try {
      // 1. Ask Firestore for the "orders" collection, but ONLY for this specific user
      const q = query(
        collection(db, "orders"), 
        where("userId", "==", uid),
        orderBy("createdAt", "desc") // Newest orders first
      );
      
      const querySnapshot = await getDocs(q);
      const ordersArray = [];
      let totalPoints = 0;

      querySnapshot.forEach((doc) => {
        const orderData = doc.data();
        ordersArray.push({ id: doc.id, ...orderData });
        
        // Let's reward them 10 beans for every dollar spent!
        if (orderData.grandTotal) {
          totalPoints += Math.floor(orderData.grandTotal * 10);
        }
      });

      setPastOrders(ordersArray);
      setLoyaltyPoints(totalPoints);
      
    } catch (error) {
      console.error("Error fetching orders:", error);
      // Note: If you get a "requires an index" error in the console, click the link Firebase provides in the error message to build the database index!
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Call our new function the moment we know who is logged in!
        fetchUserOrders(currentUser.uid);
        setLoading(false);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const handleReorder = (orderItems) => {
    // Loop through their past order and throw everything back into the cart
    orderItems.forEach(item => dispatch(addToCart(item)));
    navigate('/order');
  };

  if (loading) {
    return <div className="min-h-screen bg-amber-50 flex items-center justify-center text-orange-600 font-bold text-xl animate-pulse">Loading your profile...</div>;
  }

  const firstName = user?.displayName ? user.displayName.split(' ')[0] : 'Coffee Lover';

  return (
    <div className="min-h-screen bg-amber-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Welcome back, <span className="text-orange-600">{firstName}</span>!
            </h1>
            <p className="mt-2 text-lg text-gray-600 font-medium">
              Manage your orders, rewards, and account settings.
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-6 py-2.5 bg-white border-2 border-amber-200 text-amber-700 font-bold rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-300 shadow-sm"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-1 space-y-8">
            {/* Loyalty Card */}
            <div className="bg-orange-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
              <h2 className="text-2xl font-extrabold mb-2">The Coffee Club</h2>
              <p className="text-orange-100 font-medium mb-6">Earn free momos & drinks!</p>
              
              <div className="flex justify-between items-end mb-2">
                <span className="text-4xl font-black">{loyaltyPoints}</span>
                <span className="text-sm font-bold text-orange-200 uppercase tracking-wide">Beans</span>
              </div>
              
              <div className="w-full bg-orange-800 rounded-full h-3 mb-2 overflow-hidden">
                <div className="bg-white h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <p className="text-sm font-medium text-orange-100">
                {loyaltyPoints >= pointsToFreeItem 
                  ? "🎉 You have a free item waiting!" 
                  : `Only ${pointsToFreeItem - loyaltyPoints} more beans until your next reward!`}
              </p>
            </div>

            {/* Account Info Card */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-amber-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Profile Details</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Full Name</p>
                  <p className="text-gray-900 font-medium">{user?.displayName || "Not provided"}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-gray-900 font-medium">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-amber-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order History</h3>
              
              {pastOrders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                  <Link to="/" className="inline-block mt-4 text-orange-600 font-bold hover:text-orange-700">Browse Menu →</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {pastOrders.map((order) => (
                    <div key={order.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 hover:bg-amber-50 rounded-2xl transition-colors border border-transparent hover:border-amber-100 gap-4">
                      <div>
                        {/* Format the Firebase timestamp into a readable date */}
                        <p className="font-bold text-gray-900">
                          {order.createdAt ? new Date(order.createdAt.toDate()).toLocaleDateString() : 'Recent'}
                        </p>
                        <p className="text-sm text-gray-500 font-medium">{order.items?.length || 0} Items</p>
                      </div>
                        <div className="text-left sm:text-right flex flex-row sm:flex-col justify-between sm:justify-start w-full sm:w-auto items-center sm:items-end">
                            <p className="font-bold text-gray-900">${order.grandTotal?.toFixed(2)}</p>
                                <button 
                                    onClick={() => handleReorder(order.items)}
                                    className="text-orange-600 hover:text-orange-700 text-sm font-bold bg-orange-50 px-3 py-1 rounded-full mt-2"
                                    >
                                    Reorder
                                </button>
                        </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;