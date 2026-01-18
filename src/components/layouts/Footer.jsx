import React from "react";

const Footer = () => {
  return (
    <footer className="bg-accent text-base-content border-t border-rose-100">
      {/* Main Footer Section */}
      <div className="footer p-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between">
        {/* Brand Section */}
        <aside className="max-w-xs">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🌸</span>
            <h2 className="text-2xl font-bold text-secondary tracking-tight">
              BloomDream
            </h2>
          </div>
          <p className="mt-4 text-white leading-relaxed">
            Bringing nature's beauty straight to your doorstep. Fresh flowers
            for every occasion, curated with love and care since 2024.
          </p>
        </aside>

        {/* Quick Links */}
        <nav>
          <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
            Categories
          </h6>
          <a className="link link-hover text-white">Romantic Roses</a>
          <a className="link link-hover text-white">Wedding Bouquets</a>
          <a className="link link-hover text-white">Event Decor</a>
          <a className="link link-hover text-white">Gift Baskets</a>
        </nav>

        {/* Company Info */}
        <nav>
          <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
            Customer Care
          </h6>
          <a className="link link-hover text-white">About Our Farm</a>
          <a className="link link-hover text-white">Delivery Info</a>
          <a className="link link-hover text-white">Return Policy</a>
          <a className="link link-hover text-white">Contact Us</a>
        </nav>

        {/* Newsletter Section */}
        <form className="w-full md:w-auto">
          <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
            Stay Inspired
          </h6>
          <fieldset className="form-control w-80">
            <label className="label p-0 mb-2">
              <span className="label-text text-white">
                Subscribe for special offers and flower care tips.
              </span>
            </label>
            <div className="join">
              <input
                type="text"
                placeholder="username@email.com"
                className="input input-bordered join-item focus:border-acent focus:outline-none w-full bg-white"
              />
              <button className="btn btn-primary bg-rose-600 border-none hover:bg-rose-700 join-item text-white">
                Join
              </button>
            </div>
          </fieldset>
        </form>
      </div>

      {/* Bottom Bar: Socials & Copyright */}
      <div className="border-t border-rose-200 bg-secondary">
        <div className="footer items-center p-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4">
          <aside className="items-center grid-flow-col">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-rose-600">BloomDream</span>.
              All rights reserved.
            </p>
          </aside>

          <nav className="grid-flow-col gap-6 md:place-self-center md:justify-self-end">
            {/* Social Icons with Hover Effects */}
            <a className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
              </svg>
            </a>
            <a className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
              </svg>
            </a>
            <a className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
