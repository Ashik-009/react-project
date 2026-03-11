import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

export default function Swipxxx() {
  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper text-center text-white p-2 rounded m-x-5">
        <SwiperSlide>
          <img src="https://freeland.com.bd/banner_images/250313011433_Banner_1.jpg" alt="1st image" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://freeland.com.bd/banner_images/240313224138_Banner_2.jpg" alt="2nd image" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://freeland.com.bd/banner_images/240319222118_Banner_4.jpg" alt="3rd image" />
        </SwiperSlide>
         <SwiperSlide>
          <img src="https://freeland.com.bd/banner_images/260221223917_5180833202500_6327_3400.webp" alt="3rd image" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://freeland.com.bd/banner_images/260221223958_5180833202500_2257_3305.webp" alt="3rd image" />
        </SwiperSlide>
       
      </Swiper>
    </>
  );
}
