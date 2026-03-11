import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Allproducts = () => {

    const [Data, SetData] = useState([]);

    const fetchAPIproducts = async () => {
        try {
            const response = await fetch("https://dummyjson.com/products");
            const res = await response.json();
            SetData(res.products);
            console.log(res.products);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAPIproducts();
    }, []);

    return (
        <div className="bg-white min-h-screen py-12 font-sans">
            
            
            <div className="text-center mb-12 px-4">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Explore Our <span className="text-orange-600">Menu</span>
                </h1>
                <p className="text-lg text-gray-500 font-medium">
                    Fresh, delicious, and made just for you.
                </p>
            </div>

            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-6 max-w-7xl mx-auto">
                {Data.map(item => (
                    <Link 
                        to={`/Single/${item.id}`} 
                        key={item.id} 
                        className="group block h-full focus:outline-none"
                    >
                        <div className="flex flex-col items-center text-center p-6 h-full border border-amber-200 rounded-3xl bg-amber-50 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-amber-400 transition-all duration-300">
                            
                            
                            <div className="w-48 h-48 mb-6 overflow-hidden rounded-full shadow-inner border-4 border-white bg-white flex items-center justify-center">
                                <img 
                                    src={item.images?.[0]} 
                                    alt={item.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" 
                                />
                            </div>
                            
                            
                            <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-amber-700 transition-colors duration-300 line-clamp-1">
                                {item.title}
                            </h2>
                            
                            
                            <div className="mt-auto flex flex-col items-center w-full">
                                <p className="text-2xl font-extrabold text-orange-600 mb-3">
                                    ${item.price?.toFixed(2)}
                                </p>
                                
                                
                                <span className="inline-block px-5 py-1.5 text-sm font-bold text-amber-800 bg-amber-200 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                    View Details
                                </span>
                            </div>
                            
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Allproducts;