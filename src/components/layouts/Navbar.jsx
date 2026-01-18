"use client"; // এটি অবশ্যই ক্লায়েন্ট কম্পোনেন্ট হতে হবে
import React, { useEffect, useState } from "react";
import NavLink from "../buttons/NavLink";
import Link from "next/link";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  // পেজ লোড হওয়ার সময় কুকি চেক করা
  useEffect(() => {
    const authStatus = Cookies.get("isLoggedIn");
    setIsLoggedIn(authStatus === "true");
  }, []);

  const handleLogout = () => {
    Cookies.remove("isLoggedIn");
    setIsLoggedIn(false);
    router.push("/login");

    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "logout successful",
      showConfirmButton: false,
      timer: 1500,
    });
    router.refresh(); // পেজ রিফ্রেশ করে মিডলওয়্যারকে ট্রিগার করা
  };

  const nav = (
    <>
      <li>
        <NavLink href="/">Home</NavLink>
      </li>
      <li>
        <NavLink href="/list">List-product</NavLink>
      </li>
      <li>
        <NavLink href="/blog">blog</NavLink>
      </li>
      <li>
        <NavLink href="/addProduct">Add-Product</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Navbar Start */}
        <div className="navbar-start flex items-center">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              {nav}
            </ul>
          </div>
          <Link href="/" className="btn btn-ghost text-xl font-bold">
            <span className="text-green-600">Flor</span>aNest
          </Link>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">{nav}</ul>
        </div>

        {/* Navbar End - কন্ডিশনাল বাটন */}
        <div className="navbar-end">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="btn btn-error btn-outline rounded-full px-8"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="btn btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:border-green-600 hover:text-white rounded-full px-8 transition-all"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
