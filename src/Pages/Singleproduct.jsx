import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// 1. Import Redux hooks and your action
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const Singleproduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Initialized as an empty object since we are fetching a single item
    const [Product, SetProduct] = useState({});
    
    // 2. Initialize dispatch
    const dispatch = useDispatch();

    const fetchSingleproduct = async () => {
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`);
            const res = await response.json();
            SetProduct(res);
            console.log("Fetched Product:", res.title);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchSingleproduct();
    }, [id]); 

    // 3. The function that runs when the button is clicked
    const handleOrder = () => {
        // Dispatch the action with the product as the payload
        dispatch(addToCart(Product));
        // Route the user to the cart page to review their order
        navigate('/order'); 
    };

    return (
        <div className="max-w-5xl mx-auto my-8 p-6 md:p-12 bg-amber-50 rounded-3xl shadow-2xl border border-amber-100 flex flex-col md:flex-row items-center gap-10 md:gap-16 font-sans">
        
            {/* Image Section */}
            <div className="w-full md:w-1/2 flex justify-center">
                <img 
                    src={Product.images?.[0]} 
                    alt={Product.title || "Product Image"} 
                    className="w-full max-w-md h-auto object-cover rounded-2xl shadow-lg border-4 border-white transform hover:scale-105 transition-transform duration-500 bg-white" 
                />
            </div>

            {/* Details Section */}
            <div className="w-full md:w-1/2 flex flex-col items-start text-left space-y-5">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                    {Product.title}
                </h1>
                
                <p className="text-3xl font-black text-orange-600">
                    Price-${Product.price?.toFixed(2)}
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                    {Product.description}
                </p>

                {/* Call to Action connected to Redux */}
                <div className="w-full pt-4">
                    <button 
                        onClick={handleOrder}
                        className="w-full sm:w-auto bg-orange-600 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-orange-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                        Add to Order
                    </button>
                </div>
            </div>
        
        </div>
    );
};

export default Singleproduct;