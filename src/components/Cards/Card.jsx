"use client";
import React from "react";
import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa";
import Link from "next/link";

const Card = ({ product }) => {
  console.log("p", product);

  return (
    <Link
      href={`/list/${product._id}`}
      className="max-w-[300px] group cursor-pointer bg-white"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-[#F5F5F5] overflow-hidden">
        {/* Discount Badge */}
        <div className="absolute top-4 left-4 z-10 bg-[#E21B1B] text-white text-xs font-bold px-3 py-1 rounded-sm">
          14%
        </div>

        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
        />

        {/* Hover Actions (Optional: Add to Cart/Wishlist) */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Section */}
      <div className="py-5 text-center flex flex-col items-center gap-2">
        {/* Star Rating */}
        <div className="flex items-center gap-1 text-[#FDB913]">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStar className="text-gray-300" />
        </div>

        {/* Product Title */}
        <h3 className="text-[#333333] text-lg hover:text-green-600 transition-colors duration-300">
          {product.name}
        </h3>

        {/* Pricing */}
        <div className="flex items-center gap-3">
          <span className="text-[#6A9706] font-bold text-xl">
            ৳{product.price}
          </span>
          <span className="text-gray-400 line-through text-sm">৳3000</span>
        </div>
      </div>
    </Link>
  );
};

export default Card;
