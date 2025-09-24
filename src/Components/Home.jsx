import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-700 text-white px-6 md:px-20"
    >
      {/* Left: Profile Image */}
      <div className="flex-shrink-0 mb-8 md:mb-0 md:mr-12">
        <img
          src="/images/image1.jpg" 
          alt="Amina Abdi Nuriye"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-lg border-4 border-white"
        />
      </div>

      {/* Right: Text Content */}
      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Hi, I'm <span className="text-yellow-300">Amina Abdi Nuriye</span>
        </h1>

        {/* Rotating Roles */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          <TypeAnimation
            sequence={[
              "Full Stack Software Developer", 2000,
              "QuickBooks Accountant", 2000,
              "Henna Designer", 2000,
              "Content Creator", 2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        {/* Short Tagline */}
        <p className="text-lg mb-6 text-gray-200">
          Passionate about technology, finance, and design. Building creative and impactful solutions.
        </p>

        {/* Hire Me Button */}
        <a
          href="#contact"
          className="inline-block px-6 py-3 bg-green-600 hover:bg-green-500 rounded-lg font-semibold shadow-lg transition mb-6"
        >
          Hire Me
        </a>

        {/* Social Links */}
        <div className="flex justify-center md:justify-start space-x-6 text-2xl">
          <a href="https://github.com/aminanuriye" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:text-gray-300 transition" />
          </a>
          <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-gray-300 transition" />
          </a>
          <a href="https://wa.me/254712345678" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="hover:text-green-400 transition" />
          </a>
          <a href="https://tiktok.com/@yourtiktok" target="_blank" rel="noopener noreferrer">
            <FaTiktok className="hover:text-pink-400 transition" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
