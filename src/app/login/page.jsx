// "use client";
// import React, { use, useState } from "react";
// import Cookies from "js-cookie";
// import { useRouter, useSearchParams } from "next/navigation";
// import Swal from "sweetalert2";
// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();
//   const serchParams = useSearchParams();

//   const redirectPath = serchParams.get("redirect") || "/blog";
//   const handleLogin = (e) => {
//     e.preventDefault();

//     if ((email === "user@gmail.com") & (password === "user123")) {
//       Cookies.set("isLoggedIn", "true", { expires: 30 });
//       router.push(redirectPath);

//       Swal.fire({
//         position: "top-end",
//         icon: "success",
//         title: "Your work has been saved",
//         showConfirmButton: false,
//         timer: 1500,
//       });
//       setTimeout(() => {
//         window.location.href = redirectPath;
//       }, 1000);
//     } else {
//       Swal.fire({
//         position: "top-end",
//         icon: "error",
//         title: "Invalid credentials",
//         showConfirmButton: false,
//         timer: 1500,
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="w-full max-w-lg bg-white rounded-md shadow p-8">
//         <h2 className="text-2xl font-semibold mb-6">Login</h2>

//         {/* FORM START */}
//         <form onSubmit={handleLogin}>
//           {/* Username / Email */}
//           <div className="mb-4">
//             <label className="block text-sm font-medium mb-1">
//               Username or email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               required
//               value={email}
//               defaultValue="user@gmail.com"
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-4">
//             <label className="block text-sm font-medium mb-1">
//               Password <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               defaultValue="user123"
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>

//           {/* Actions */}
//           <div className="flex items-center justify-between mb-6">
//             <a href="#" className="text-sm text-gray-600 hover:underline">
//               Lost your password?
//             </a>

//             <div className="flex items-center gap-2">
//               <input type="checkbox" id="remember" />
//               <label htmlFor="remember" className="text-sm">
//                 Remember me
//               </label>
//             </div>
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-medium"
//           >
//             LOGIN
//           </button>
//         </form>
//         {/* FORM END */}
//       </div>
//     </div>
//   );
// };

// export default Login;

"use client";
import React, { useState, Suspense } from "react"; // Suspense ইমপোর্ট করুন
import Cookies from "js-cookie";
import { useRouter, useSearchParams } from "next/navigation";
import Swal from "sweetalert2";

// ১. লগইন ফর্মের মূল অংশটি এখানে থাকবে
const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const serchParams = useSearchParams();

  const redirectPath = serchParams.get("redirect") || "/blog";

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "user@gmail.com" && password === "user123") {
      Cookies.set("isLoggedIn", "true", { expires: 30 });

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Login Successful",
        showConfirmButton: false,
        timer: 1500,
      });

      setTimeout(() => {
        window.location.href = redirectPath;
      }, 1000);
    } else {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Invalid credentials",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white rounded-md shadow p-8">
        <h2 className="text-2xl font-semibold mb-6">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Username or email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <a href="#" className="text-sm text-gray-600 hover:underline">
              Lost your password?
            </a>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember" className="text-sm">
                Remember me
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-medium"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

// ২. মেইন এক্সপোর্ট যা Suspense ব্যবহার করে এরর দূর করবে
export default function Login() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
