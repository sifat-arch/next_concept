"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import user1 from "../../../public/assets/user1.jpg";
import user2 from "../../../public/assets/user2.jpg";
import user3 from "../../../public/assets/user3.jpg";
import user4 from "../../../public/assets/user4.jpg";
import user5 from "../../../public/assets/user5.jpg";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      text: "When a beautiful design is combined with powerful technology, it truly is an artwork. I love how my website operates and looks with this theme. Thank you for the awesome product.",
      name: "LINDSY NELOMS",
      designation: "CEO OF SFD",
      image: user1, // এখানে আপনার ইমেজ পাথ দিন
    },
    {
      id: 2,
      text: "FloraNest has completely changed the vibe of my living room. Their plants are healthy, and the delivery service is top-notch. Highly recommended for plant lovers!",
      name: "SARAH JESSICA",
      designation: "Interior Designer",
      image: user2,
    },
    {
      id: 3,
      text: "FloraNest has completely changed the vibe of my living room. Their plants are healthy, and the delivery service is top-notch. Highly recommended for plant lovers!",
      name: "STIVEN WILLIAMS",
      designation: "Interior Designer",
      image: user3,
    },
    {
      id: 4,
      text: "FloraNest has completely changed the vibe of my living room. Their plants are healthy, and the delivery service is top-notch. Highly recommended for plant lovers!",
      name: "JOFRA ARICH",
      designation: "Interior Designer",
      image: user4,
    },
    {
      id: 5,
      text: "FloraNest has completely changed the vibe of my living room. Their plants are healthy, and the delivery service is top-notch. Highly recommended for plant lovers!",
      name: "jUSPRIT BUMRAH",
      designation: "Interior Designer",
      image: user5,
    },
  ];

  return (
    <section className="bg-white py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif text-gray-800 mb-4">
            What Our Customers Says ?
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto"></div>
        </div>

        <div className="relative group">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={50}
            slidesPerView={1}
            navigation={{
              nextEl: ".button-next",
              prevEl: ".button-prev",
            }}
            autoplay={{ delay: 5000 }}
            loop={true}
            className="max-w-4xl mx-auto"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="flex flex-col items-center text-center">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <FaQuoteLeft className="text-6xl text-gray-100" />
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg md:text-xl text-gray-600 italic leading-relaxed mb-8 px-4 md:px-10">
                    “ {review.text} ”
                  </p>

                  {/* User Info */}
                  <div className="flex flex-col items-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-gray-50 shadow-sm">
                      <Image
                        src={review.image}
                        alt={review.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="text-sm font-bold tracking-[0.2em] text-gray-900 uppercase">
                      {review.name} / {review.designation}
                    </h4>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 text-4xl text-gray-400 hover:text-black transition-colors hidden md:block">
            <FaChevronLeft />
          </button>
          <button className="button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 text-4xl text-gray-400 hover:text-black transition-colors hidden md:block">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
