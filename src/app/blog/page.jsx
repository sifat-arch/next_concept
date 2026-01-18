import React from "react";

import Link from "next/link";
import img1 from "../../../public/assets/blog1.jpg"
import img2 from "../../../public/assets/blog2.jpg";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaGooglePlusG,
  FaLinkedinIn,
} from "react-icons/fa";
import Image from "next/image";

const Blog = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 bg-white text-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* --- বাম পাশের মেইন ব্লগ সেকশন --- */}
        <div className="lg:col-span-3">
          {/* ব্লগ ইমেজ */}
          <div className="relative h-[500px] w-full mb-8">
            <Image
              src={img1}
              alt="Blog Header"
              fill
              className="object-cover rounded-sm"
            />
          </div>

          {/* ব্লগ প্যারাগ্রাফ ১ */}
          <p className="mb-6 leading-relaxed text-gray-600">
            Aenean et tempor eros, vitae sollicitudin velit. Etiam varius enim
            nec quam tempor, sed efficitur ex ultrices. Phasellus pretium est
            vel dui vestibulum condimentum. Aenean nec suscipit nibh. Phasellus
            nec lacus id arcu facilisis elementum.
          </p>

          {/* Blockquote (ইমেজের মত ডিজাইন) */}
          <blockquote className="border-l-4 border-green-500 bg-gray-50 p-8 my-8 italic text-lg text-gray-700">
            "Quisque semper nunc vitae erat pellentesque, ac placerat arcu
            consectetur. In venenatis elit ac ultrices convallis. Duis est nisi,
            tincidunt ac urna sed, cursus blandit lectus."
          </blockquote>

          {/* ব্লগ প্যারাগ্রাফ ২ */}
          <p className="mb-6 leading-relaxed text-gray-600">
            Suspendisse turpis ipsum, tempus in nulla eu, posuere pharetra nibh.
            In dignissim vitae lorem non mollis. Praesent pretium tellus in
            tortor viverra condimentum. Nullam dignissim facilisis nisl,
            accumsan placerat justo ultricies vel.
          </p>

          {/* Tags এবং Social Share */}
          <div className="flex flex-col md:flex-row justify-between items-center border-t pt-6 mt-10 gap-4">
            <div className="flex gap-2 items-center">
              <span className="font-bold">Tags:</span>
              <span className="text-gray-500">fashion, t-shirt, white</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold">Share This Post:</span>
              <div className="flex gap-3">
                <FaFacebookF className="cursor-pointer hover:text-blue-600" />
                <FaTwitter className="cursor-pointer hover:text-blue-400" />
                <FaPinterestP className="cursor-pointer hover:text-red-600" />
                <FaGooglePlusG className="cursor-pointer hover:text-red-500" />
                <FaLinkedinIn className="cursor-pointer hover:text-blue-700" />
              </div>
            </div>
          </div>
        </div>

        {/* --- ডান পাশের সাইডবার --- */}
        <div className="lg:col-span-1 space-y-10">
          {/* সার্চ বার */}
          <div>
            <div className="flex items-center border">
              <input
                type="text"
                placeholder="Search..."
                className="w-full p-2 outline-none"
              />
              <button className="bg-black text-white px-4 py-2 text-sm font-bold uppercase">
                Search
              </button>
            </div>
          </div>

          {/* Recent Comments */}
          <div>
            <h3 className="font-bold border-b-2 border-gray-100 pb-2 mb-4 uppercase text-sm tracking-widest">
              Recent Comments
            </h3>
            <ul className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <li key={i} className="flex gap-3 items-start">
                  <div className="w-10 h-10 bg-gray-400 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold">
                    R
                  </div>
                  <p className="text-xs text-gray-600">
                    <span className="text-green-600 font-bold">demo</span> says:
                    Quisque semper nunc
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Posts */}
          <div>
            <h3 className="font-bold border-b-2 border-gray-100 pb-2 mb-4 uppercase text-sm tracking-widest">
              Recent Posts
            </h3>
            <ul className="space-y-4">
              {["Blog Image Post", "Post With Gallery", "Post With Audio"].map(
                (post, i) => (
                  <li key={i} className="flex gap-4 items-center">
                    <div className="w-16 h-12 bg-gray-200 relative flex-shrink-0">
                      <Image
                        src={img2}
                        alt="post"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold hover:text-green-600 cursor-pointer">
                        {post}
                      </h4>
                      <span className="text-[10px] text-gray-400 uppercase">
                        March 16, 2018
                      </span>
                    </div>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold border-b-2 border-gray-100 pb-2 mb-4 uppercase text-sm tracking-widest">
              Categories
            </h3>
            <ul className="text-xs space-y-3 text-gray-600">
              <li className="hover:text-green-600 cursor-pointer">Audio</li>
              <li className="hover:text-green-600 cursor-pointer">Company</li>
              <li className="hover:text-green-600 cursor-pointer">Gallery</li>
              <li className="hover:text-green-600 cursor-pointer">Image</li>
            </ul>
          </div>

          {/* Tags */}
          <div>
            <h3 className="font-bold border-b-2 border-gray-100 pb-2 mb-4 uppercase text-sm tracking-widest">
              Tag Products
            </h3>
            <div className="flex gap-2 flex-wrap">
              {["asian", "brown", "euro"].map((tag) => (
                <span
                  key={tag}
                  className="border px-3 py-1 text-[10px] uppercase text-gray-500 hover:bg-black hover:text-white cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
