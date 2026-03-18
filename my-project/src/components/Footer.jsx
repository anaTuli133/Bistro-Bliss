import React from "react";
import logo from "../assets/Logo (1).png";
import picone from "../assets/picone.png";
import pictwo from "../assets/pictwo.png";
import picthree from "../assets/picthree.png";
import picfour from "../assets/picfour.png";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-8">

        
        <div className="w-full md:w-[25%]">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Logo"  />
            
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            In the new era of technology we look at the future with certainty 
            and pride for our company and.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition">
              <FaTwitter className="text-white" />
            </a>
            <a href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition">
              <FaFacebookF className="text-white" />
            </a>
            <a href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition">
              <FaInstagram className="text-white" />
            </a>
            <a href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition">
              <FaGithub className="text-white" />
            </a>
          </div>
        </div>

      
        <div className="w-full md:w-[15%]">
          <h3 className="text-lg font-semibold text-white">Pages</h3>
          <ul className="mt-4 space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Menu</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">Delivery</a></li>
          </ul>
        </div>

      
        <div className="w-full md:w-[15%]">
          <h3 className="text-lg font-semibold text-white">Utility Pages</h3>
          <ul className="mt-4 space-y-2">
            <li><a href="#" className="hover:text-white">Start Here</a></li>
            <li><a href="#" className="hover:text-white">Styleguide</a></li>
            <li><a href="#" className="hover:text-white">Password Protected</a></li>
            <li><a href="#" className="hover:text-white">404 Not Found</a></li>
            <li><a href="#" className="hover:text-white">Licenses</a></li>
            <li><a href="#" className="hover:text-white">Changelog</a></li>
            <li><a href="#" className="hover:text-white">View More</a></li>
          </ul>
        </div>

        
        <div className="w-full md:w-[35%]">
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us On Instagram</h3>
          <div className="grid grid-cols-2 gap-3">
            <img src={picone} alt="food1" className="rounded-lg shadow-md" />
            <img src={pictwo} alt="food2" className="rounded-lg shadow-md" />
            <img src={picthree} alt="food3" className="rounded-lg shadow-md" />
            <img src={picfour} alt="food4" className="rounded-lg shadow-md" />
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
        Copyright © 2023 Hashtag Developer. All Rights Reserved
      </div>
    </footer>
  );
}
