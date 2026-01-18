"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  FaStar,
  FaRegStar,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaGooglePlusG,
  FaLinkedinIn,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const DetailsCard = ({ product }) => {
  console.log("product is", product);

  const [selectedImage, setSelectedImage] = useState(
    "https://i.ibb.co.com/jZR75hjq/whitethoughtful.jpg"
  );
  const [quantity, setQuantity] = useState(1);

  const thumbnails = [
    "https://i.ibb.co.com/jZR75hjq/whitethoughtful.jpg",
    "https://i.ibb.co.com/j9CPmpDr/rose.jpg",
    "https://i.ibb.co.com/j1Yfys5/pink-Clacic.jpg",
    "https://i.ibb.co.com/gMQyCX3t/lili.jpg",
  ];

  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side: Image Gallery */}
        <div>
          <div className="relative aspect-square w-full bg-[#F9F9F9] border border-gray-100 overflow-hidden mb-4">
            <Image
              src={product.image}
              alt="Product Main Image"
              fill
              className="object-contain p-10 transition-all duration-500"
            />
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            {thumbnails.map((img, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`relative aspect-square cursor-pointer bg-[#F9F9F9] border ${
                  selectedImage === img ? "border-green-600" : "border-gray-200"
                } hover:border-green-600 transition-all`}
              >
                <Image
                  src={img}
                  alt="thumb"
                  fill
                  className="object-contain p-2"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Product Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-serif text-gray-800">
              {product.name}
            </h1>
            <div className="flex gap-2">
              <button className="p-2 bg-[#82B441] text-white rounded hover:bg-green-700 transition-colors">
                <FaChevronLeft size={12} />
              </button>
              <button className="p-2 bg-[#82B441] text-white rounded hover:bg-green-700 transition-colors">
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-[#FDB913] text-sm">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar className="text-gray-300" />
            </div>
            <span className="text-xs text-gray-400 font-light italic">
              (customer review)
            </span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-[#82B441]">
              ৳{product.price}
            </span>
            <span className="text-xl text-gray-400 line-through">৳3000</span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-8 border-b border-gray-100 pb-8">
            {product.description}
          </p>

          {/* Options Section */}
          <div className="space-y-6 mb-8">
            <h4 className="font-bold text-gray-800 uppercase text-sm tracking-wider">
              Available Options
            </h4>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Color
              </label>
              <div className="flex gap-2">
                {["black", "gray-300", "red-600", "yellow-400"].map((color) => (
                  <button
                    key={color}
                    className={`w-8 h-8 rounded border border-gray-200 bg-${color}`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center border border-gray-200 rounded">
                <span className="px-4 py-2 text-sm text-gray-500">
                  Quantity
                </span>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-16 py-2 text-center focus:outline-none font-bold"
                />
              </div>
              <button className="bg-[#82B441] hover:bg-green-700 text-white font-bold px-10 py-3 uppercase text-sm tracking-widest transition-all">
                Add To Cart
              </button>
            </div>
          </div>

          {/* Secondary Actions */}
          <div className="flex flex-col gap-2 text-sm text-gray-500 mb-8 font-medium">
            <button className="hover:text-green-600 text-left w-fit">
              + Add to Wishlist
            </button>
            <button className="hover:text-green-600 text-left w-fit">
              + Compare
            </button>
            <p className="mt-4">
              <span className="text-gray-800 font-bold">Category:</span>{" "}
              Clothing
            </p>
          </div>

          {/* Social Share */}
          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-2 bg-[#3B5998] text-white px-3 py-1 rounded text-xs hover:opacity-90">
              <FaFacebookF /> Like
            </button>
            <button className="flex items-center gap-2 bg-[#1DA1F2] text-white px-3 py-1 rounded text-xs hover:opacity-90">
              <FaTwitter /> Tweet
            </button>
            <button className="flex items-center gap-2 bg-[#BD081C] text-white px-3 py-1 rounded text-xs hover:opacity-90">
              <FaPinterestP /> Save
            </button>
            <button className="flex items-center gap-2 bg-[#DD4B39] text-white px-3 py-1 rounded text-xs hover:opacity-90">
              <FaGooglePlusG /> Share
            </button>
            <button className="flex items-center gap-2 bg-[#0077B5] text-white px-3 py-1 rounded text-xs hover:opacity-90">
              <FaLinkedinIn /> Linked
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsCard;
