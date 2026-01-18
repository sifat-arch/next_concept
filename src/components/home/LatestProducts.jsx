"use client";
import React from "react";
import Image from "next/image";
// Swiper এবং প্রয়োজনীয় মডিউলগুলো ইম্পোর্ট করুন
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

// Swiper এর স্টাইলগুলো ইম্পোর্ট করুন
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const LatestProducts = () => {
  const images = [
    "https://i.ibb.co.com/cXynpTpD/bloome-Dream.jpg",
    "https://i.ibb.co.com/kgSMG97s/gada.jpg",
    "https://i.ibb.co.com/wZJpTVwx/hand-Buket.jpg",
    "https://i.ibb.co.com/cSRFL1m8/jarbarabox.webp",
    "https://i.ibb.co.com/gMQyCX3t/lili.jpg",
    "https://i.ibb.co.com/BKTx8LMx/mixed-Sprimg.jpg",
    "https://i.ibb.co.com/j1Yfys5/pink-Clacic.jpg",
    "https://i.ibb.co.com/KxkbR8fB/Rojoni.jpg",
    "https://i.ibb.co.com/j9CPmpDr/rose.jpg",
    "https://i.ibb.co.com/rRzmzkhT/sun.jpg",
    "https://i.ibb.co.com/Cs4hxDcy/tulip.jpg",
    "https://i.ibb.co.com/jZR75hjq/whitethoughtful.jpg",
  ];

  return (
    <div className="w-full h-screen overflow-hidden">
      <Swiper
        // এখানে Autoplay মডিউলটি যুক্ত করা হয়েছে
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect={"fade"} // স্লাইড পরিবর্তনের সময় ফেড ইফেক্ট হবে
        loop={true} // স্লাইডারটি লুপ আকারে চলবে
        centeredSlides={true}
        autoplay={{
          delay: 2500, // ২.৫ সেকেন্ড পর পর স্লাইড পরিবর্তন হবে
          disableOnInteraction: false, // মাউস দিয়ে ড্র্যাগ করলেও অটো-প্লে বন্ধ হবে না
        }}
        pagination={{
          clickable: true, // ডটগুলোতে ক্লিক করলে স্লাইড কাজ করবে
        }}
        navigation={true} // ডানে-বামে নেভিগেশন অ্যারো থাকবে
        className="h-full w-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image
                src={img}
                alt={`FloraNest Slide ${index + 1}`}
                fill
                priority={index === 0} // প্রথম ছবিটিকে হাই প্রায়োরিটি দিবে
                className="object-cover" // ইমেজ স্ক্রিন অনুযায়ী সুন্দরভাবে বসে যাবে
              />

              {/* ইমেজের ওপর হালকা একটি ওভারলে (ঐচ্ছিক) */}
              <div className="absolute inset-0 bg-black/30"></div>

              {/* কন্টেন্ট লেয়ার */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-wide drop-shadow-lg">
                  FloraNest Collections
                </h1>
                <p className="mt-4 text-lg md:text-xl font-light uppercase tracking-[5px]">
                  Experience Nature Purely
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LatestProducts;
