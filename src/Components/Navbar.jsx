import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaTiktok } from "react-icons/fa";
import resume from '../assets/resume.pdf';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-700 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        {/* Logo / Name */}
        <div className="text-xl font-bold">Amina Abdi Nuriye</div>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-blue-300 transition">Home</a>
          <a href="#about" className="hover:text-blue-300 transition">About</a>
          <a href="#skills-hobbies" className="hover:text-blue-300 transition">Skills</a>
          <a href="#projects" className="hover:text-blue-300 transition">Projects</a>
          <a href="#contact" className="hover:text-blue-300 transition">Contact</a>
        </div>

        {/* Social Icons + Download CV */}
        <div className="flex space-x-4 items-center">
          <a href="https://github.com/aminanuriye" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:text-gray-300 transition" />
          </a>
          <a href="https://linkedin.com/in/Amina Nuriye" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-gray-300 transition" />
          </a>
          <a href="https://wa.me/254740104282" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="hover:text-gray-300 transition" />
          </a>
          <a href="https://tiktok.com/@kalisocod47" target="_blank" rel="noopener noreferrer">
            <FaTiktok className="hover:text-gray-300 transition" />
          </a>
          <a
            href={resume}
            download="resume.pdf"
            className="px-3 py-1 bg-teal-600 hover:bg-teal-500 text-white rounded shadow transition"
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
