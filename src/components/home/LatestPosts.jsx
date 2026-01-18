import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaRegMessage } from "react-icons/fa6";
import img1 from "../../../public/assets/img-1.jpg";
import img2 from "../../../public/assets/img-2.jpg";
import img3 from "../../../public/assets/img-3.jpg";

const LatestPosts = () => {
  const posts = [
    {
      id: 2,
      title: "Post With Gallery",
      author: "admin",
      date: "July 16, 2021",
      description:
        "Donec vitae hendrerit arcu, sit amet faucibus nisl. Cras pretium arcu ex. Aenean posuere libero eu augue condimentum rhoncus praesent",
      image: img1,
    },
    {
      id: 3,
      title: "Post With Audio",
      author: "admin",
      date: "July 16, 2021",
      description:
        "Donec vitae hendrerit arcu, sit amet faucibus nisl. Cras pretium arcu ex. Aenean posuere libero eu augue condimentum rhoncus praesent",
      image: img2,
    },
    {
      id: 4,
      title: "Post With Audio",
      author: "admin",
      date: "July 16, 2021",
      description:
        "Donec vitae hendrerit arcu, sit amet faucibus nisl. Cras pretium arcu ex. Aenean posuere libero eu augue condimentum rhoncus praesent",
      image: img3,
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-gray-800 mb-4">
            Our Latest Posts
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto"></div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="group">
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden mb-5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800 hover:text-green-600 cursor-pointer transition-colors">
                  {post.title}
                </h3>

                <div className="text-sm text-gray-500">
                  By{" "}
                  <span className="text-green-600 font-medium">
                    {post.author}
                  </span>{" "}
                  / {post.date}
                </div>

                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {post.description}
                </p>

                {/* Footer of Card */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-sm font-bold uppercase tracking-wider border-b-2 border-black pb-1 hover:text-green-600 hover:border-green-600 transition-all"
                  >
                    Continue Reading
                  </Link>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <FaRegMessage />
                    <span>0</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;
