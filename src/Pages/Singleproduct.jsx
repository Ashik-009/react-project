import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Singleproduct = () => {
    
    const { id } = useParams();

    
    const [Product, SetProduct] = useState({});

    const fetchSingleproduct = async () => {
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`);
            const res = await response.json();
            SetProduct(res);
            console.log(res.images);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchSingleproduct();
    }, [id]); 

    return (
        <div className="max-w-5xl mx-auto my-8 p-6 md:p-12 bg-amber-50 rounded-3xl shadow-2xl border border-amber-100 flex flex-col md:flex-row items-center gap-10 md:gap-16 font-sans">
        
            
            <div className="w-full md:w-1/2 flex justify-center">
                <img 
                    src={Product.images?.[0]} 
                    alt={Product.title || "Product Image"} 
                    className="w-full max-w-md h-auto object-cover rounded-2xl shadow-lg border-4 border-white transform hover:scale-105 transition-transform duration-500 bg-white" 
                />
            </div>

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

                
                <div className="w-full pt-4">
                    <button className="w-full sm:w-auto bg-orange-600 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-orange-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        Add to Order
                    </button>
                </div>
            </div>
        
        </div>
    );
};

export default Singleproduct;