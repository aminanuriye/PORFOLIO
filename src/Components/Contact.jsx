import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-6 md:px-20 text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
        <p className="text-gray-300 mb-10">
          Interested in working together? Let's connect!  
          Whether it's a project, a job opportunity, or just to say hi — I'd love to hear from you.
        </p>

        {/* Hire Me CTA */}
        <h3 className="text-2xl font-semibold mb-8 text-teal-300">
          💼 Hire Me
        </h3>

        {/* Contact Form */}
        <form
          action="https://formspree.io/f/xpwyzped"  // ✅ 
          method="POST"
          className="bg-gray-800/70 p-8 rounded-xl shadow-md border border-gray-700 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-600 text-white font-medium py-3 rounded-lg transition"
          >
            Send Message
          </button>
        </form>

        {/* WhatsApp Direct Contact */}
        <div className="mt-10">
          <a
            href="https://wa.me/254740104282"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-lg shadow-lg transition"
          >
            <FaWhatsapp className="text-2xl" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Email Shortcut */}
        <div className="mt-6">
          <a
            href="mailto:aminanariye959@gmail.com"
            className="inline-flex items-center space-x-3 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg shadow-lg transition"
          >
            <FaEnvelope className="text-2xl" />
            <span>Send Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
