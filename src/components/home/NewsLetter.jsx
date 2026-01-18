import React from "react";
import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  return (
    <section className="bg-white py-20 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header (Services Section এর আদলে) */}
        <div className="text-center mb-12 relative">
          <h4 className="absolute inset-0 flex justify-center items-center text-6xl md:text-8xl font-bold text-gray-50 opacity-10 -z-10 select-none uppercase tracking-widest">
            Newsletter
          </h4>
          <h2 className="text-4xl font-serif text-gray-800 mb-4 tracking-wide">
            Subscribe To Us
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto mb-6"></div>
          <p className="max-w-xl mx-auto text-gray-600 leading-relaxed text-sm md:text-base">
            Join today to receive our new plants, special offers, and gardening
            tips delivered straight to your inbox.
          </p>
        </div>

        {/* Input Form Section */}
        <div className="max-w-2xl mx-auto mt-10">
          <form className="relative flex flex-col sm:flex-row items-center gap-0 border-b-2 border-gray-200 focus-within:border-green-600 transition-all duration-300">
            <input
              type="email"
              placeholder="Enter your email address here..."
              className="w-full bg-transparent py-4 px-2 text-gray-700 focus:outline-none text-lg"
              required
            />
            <button
              type="submit"
              className="group flex items-center gap-2 text-gray-800 hover:text-green-600 font-bold uppercase tracking-widest py-4 px-4 transition-colors"
            >
              Subscribe
              <FaPaperPlane className="text-sm group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-6 flex justify-center">
            <p className="text-xs text-gray-400 uppercase tracking-tighter">
              Stay updated with FloraNest community
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
