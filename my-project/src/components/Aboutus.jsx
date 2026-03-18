import React from "react";
import Food from "../assets/Food.png";
export default function AboutUs() {
    return (
        <section className="py-16 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Image */}
                <div className="relative">
                    <img
                        src={Food}
                        alt="Food"

                    />
                    {/* Contact Card
          <div className="absolute bottom-4 left-4 bg-gray-800 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Come and visit us</h3>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Phone size={16} /> (414) 857 – 0107
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} /> happytummy@restaurant.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} /> 837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles
              </p>
            </div>
          </div> */}
                </div>

                {/* Right Side - Content */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                        We provide healthy food for your family.
                    </h2>
                    <p className="text-gray-600 mb-4">
                        Our story began with a vision to create a unique dining experience
                        that merges fine dining, exceptional service, and a vibrant ambiance.
                        Rooted in city's rich culinary culture, we aim to honor our local roots
                        while infusing a global palate.
                    </p>
                    <p className="text-gray-600 mb-6">
                        At place, we believe that dining is not just about food, but also
                        about the overall experience. Our staff, renowned for their warmth
                        and dedication, strives to make every visit an unforgettable event.
                    </p>
                    <button className="px-6 py-3 border border-gray-800 rounded-full 
  hover:bg-gray-800 hover:text-white 
  transition duration-500 ease-in-out">
                        More About Us
                    </button>
                </div>
            </div>
        </section>
    );
}
