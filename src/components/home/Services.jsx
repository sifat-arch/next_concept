import React from "react";
import { FaTruck, FaCreditCard, FaUndoAlt } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Free Delivery",
      description: "Free shipping around the world for all orders over $120",
      icon: <FaTruck className="text-4xl text-green-600" />,
    },
    {
      id: 2,
      title: "Safe Payment",
      description:
        "With our payment gateway, don't worry about your information",
      icon: <FaCreditCard className="text-4xl text-green-600" />,
    },
    {
      id: 3,
      title: "Friendly Services",
      description: "You have 30-day return guarantee for every single order",
      icon: <FaUndoAlt className="text-4xl text-green-600" />,
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Header Section */}
        <div className="text-center mb-16 relative">
          <h4 className="absolute inset-0 flex justify-center items-center text-6xl md:text-8xl font-bold text-gray-50 opacity-10 -z-10 select-none uppercase tracking-widest">
            The Choice
          </h4>
          <h2 className="text-4xl font-serif text-gray-800 mb-4 tracking-wide">
            FloraNest
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed text-sm md:text-base">
            Commodo sociosqu venenatis cras dolor sagittis integer luctus sem
            primis eget maecenas sedurna malesuada consectetuer.
          </p>
        </div>

        {/* Features/Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex items-start gap-4 px-8 py-4 ${
                index !== services.length - 1
                  ? "md:border-r border-gray-100"
                  : ""
              }`}
            >
              <div className="flex-shrink-0 mt-1">{service.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1 leading-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
