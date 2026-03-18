import { FaPhone, FaEnvelope } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import Logo from "../assets/logo.jpeg";

export default function Menu() {
  return (
    <header className="w-full">
      
      <div className="bg-gray-800 text-white text-sm flex">
       
        <div className="w-1/2 flex gap-6 px-6 py-2">
          <span className="flex items-center gap-2">
            <FaPhone size={14} /> (414) 857 - 0107
          </span>
          <span className="flex items-center gap-2">
            <FaEnvelope size={14} /> yummy@bistrobliss
          </span>
        </div>

        
        <div className="w-1/2 flex justify-end gap-4 px-6 py-2">
          <FaTwitter />
          <FaFacebookF />
          <FaInstagram />
          <FaGithub/>
        </div>
      </div>

      
      <nav className="flex items-center shadow px-8 py-4">
        {/* Logo (w-1/3) */}
        <div className="w-1/3 flex items-center">
          <img src={Logo} alt="logo" />
        </div>

        {/* Menu Items (w-1/3) */}
        <ul className="w-1/3 flex justify-center text-center gap-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-green-700 transition duration-500 ease-in-out">Home</a></li>
          <li><a href="#" className="hover:text-green-700 transition duration-500 ease-in-out">About</a></li>
          <li><a href="#" className="hover:text-green-700 transition duration-500 ease-in-out">Menu</a></li>
          <li><a href="#" className="hover:text-green-700 transition duration-500 ease-in-out">Pages</a></li>
          <li><a href="#" className="hover:text-green-700 transition duration-500 ease-in-out">Contact</a></li>
        </ul>

        
        <div className="w-1/3 flex justify-end">
          <button className="border border-black px-4 py-2 roundepx-6 py-3 border border-gray-800 rounded-full 
  hover:bg-gray-800 hover:text-white transition duration-500 ease-in-out">
            Book A Table
          </button>
        </div>
      </nav>
    </header>
  );
}
