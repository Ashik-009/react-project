import React from 'react';
import { Link } from 'react-router-dom';
// 1. Import Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

// 2. Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const Swipxxx = () => {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1600&auto=format&fit=crop",
      title: "Morning Roast & Steam.",
      subtitle: "Start your day with our signature house blend and freshly prepared momos.",
      cta: "Order Now",
      link: "/order"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop",
      title: "Cozy Up Your Afternoon.",
      subtitle: "The perfect atmosphere for working, reading, or catching up with friends.",
      cta: "Find a Table",
      link: "/contact"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?q=80&w=1600&auto=format&fit=crop",
      title: "Authentic Himalayan Momos.",
      subtitle: "Hand-folded daily, steamed to perfection, and served with our spicy roasted tomato chutney.",
      cta: "View Menu",
      link: "#menu-section" 
    }
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-10 mb-12 font-sans">
      
      {/* The Carousel Container */}
      <div className="relative h-100 sm:h-125 lg:h-150 w-full overflow-hidden rounded-4xl shadow-2xl">
        
        <Swiper
          // 3. Configure Swiper settings
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{ 
            delay: 5000, 
            disableOnInteraction: false 
          }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true 
          }}
          navigation={true}
          className="w-full h-full group" // 'group' helps us show arrows on hover via CSS if we wanted to
          
          // Customizing Swiper's default CSS variables to match your orange theme!
          style={{
            '--swiper-navigation-color': '#ffffff',
            '--swiper-pagination-color': '#ea580c', // Tailwind's orange-600
            '--swiper-pagination-bullet-inactive-color': '#ffffff',
            '--swiper-pagination-bullet-inactive-opacity': '0.6',
            '--swiper-navigation-size': '25px',
          }}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              {/* Swiper passes 'isActive' to let us know if this slide is currently visible */}
              {({ isActive }) => (
                <div className="w-full h-full relative">
                  
                  {/* Background Image */}
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
                  
                  {/* Text Content - Notice how we only apply the animations if 'isActive' is true! */}
                  <div className="absolute bottom-0 left-0 w-full p-8 sm:p-16 flex flex-col items-start z-10">
                    <h2 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg ${isActive ? 'animate-[slideUp_0.5s_ease-out_forwards]' : 'opacity-0 transform translate-y-4'}`}>
                      {slide.title}
                    </h2>
                    
                    <p className={`text-lg sm:text-xl text-amber-100 font-medium mb-8 max-w-2xl drop-shadow-md ${isActive ? 'animate-[slideUp_0.5s_ease-out_0.2s_forwards]' : 'opacity-0 transform translate-y-4'}`}>
                      {slide.subtitle}
                    </p>
                    
                    <div className={`${isActive ? 'animate-[slideUp_0.5s_ease-out_0.4s_forwards]' : 'opacity-0 transform translate-y-4'}`}>
                      {slide.link.startsWith('#') ? (
                        <button 
                          onClick={() => document.getElementById(slide.link.substring(1))?.scrollIntoView({ behavior: 'smooth' })}
                          className="bg-orange-600 text-white font-bold text-lg py-3 px-8 rounded-full hover:bg-orange-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                          {slide.cta}
                        </button>
                      ) : (
                        <Link 
                          to={slide.link}
                          className="bg-orange-600 text-white font-bold text-lg py-3 px-8 rounded-full hover:bg-orange-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                          {slide.cta}
                        </Link>
                      )}
                    </div>
                  </div>

                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Tailwind Custom Animations for the text sliding up */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        /* Optional: Add a subtle drop shadow to Swiper arrows so they pop against bright images */
        .swiper-button-next, .swiper-button-prev {
          filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.5));
          background-color: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(4px);
          width: 50px !important;
          height: 50px !important;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .swiper-button-next:hover, .swiper-button-prev:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default Swipxxx;