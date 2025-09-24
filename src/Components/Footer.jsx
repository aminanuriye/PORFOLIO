import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaTiktok } from "react-icons/fa";

function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-700 text-white shadow-inner z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <p className="text-sm">&copy; {new Date().getFullYear()} Amina Abdi Nuriye. All rights reserved.</p>
        <div className="flex space-x-4">
          <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:text-gray-300 transition" />
          </a>
          <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-gray-300 transition" />
          </a>
          <a href="https://wa.me/254712345678" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="hover:text-gray-300 transition" />
          </a>
          <a href="https://tiktok.com/@yourtiktok" target="_blank" rel="noopener noreferrer">
            <FaTiktok className="hover:text-gray-300 transition" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
