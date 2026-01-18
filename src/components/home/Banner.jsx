import React from "react";
import Image from "next/image";
import bannerImg from "../../../public/assets/banner.jpg";

const Banner = () => {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bannerImg}
          alt="FloraNest Banner"
          fill
          priority
          className="object-cover"
        />
        {/* Dark Gradient Overlay for readability */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
            Bring Nature <br />
            <span className="text-green-400">Into Your Home</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
            FloraNest-এ খুঁজে পান আপনার পছন্দের সব ইনডোর ও আউটডোর গাছ। আপনার
            ঘরকে করে তুলুন আরও সজীব এবং প্রাণবন্ত।
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/40">
              Shop Now
            </button>
            <button className="px-8 py-3 border-2 border-white hover:bg-white hover:text-green-900 text-white font-semibold rounded-full transition-all duration-300">
              Explore Collections
            </button>
          </div>
        </div>
      </div>

      {/* Optional: Bottom Decorative Wave or Blur */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Banner;
