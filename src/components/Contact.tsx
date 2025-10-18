'use client';

import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-white py-20 px-6 overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-12 text-black"
        >
          Contact
          <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-yellow-400 rounded"></span>
        </motion.h2>
        {/* <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold mb-16 text-black relative inline-block"
         >
           Contact
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-yellow-400 rounded"></span>
         </motion.h2> */}

        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-left font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-left font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-left font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-md transition-colors duration-300"
          >
            Send
          </button>
        </form>

        <div className="flex justify-center space-x-6 mt-10">
          <a href="https://www.instagram.com/baig_anousha/" className="text-gray-800 hover:text-yellow-500 text-2xl">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/anousha-baig-021a832b6/" className="text-gray-800 hover:text-yellow-500 text-2xl">
            <FaLinkedin />
          </a>
          <a href="#" className="text-gray-800 hover:text-yellow-500 text-2xl">
            <FaEnvelope />
          </a>
        </div>

        <p className="text-gray-600 mt-6">Anoushaa Baig © 2025</p>
      </div>

      {/* ✅ Smooth Yellow Wave Background */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="w-full h-40 md:h-56"
        >
          <path
            fill="#FACC15"
            fillOpacity="1"
            d="M0,256L48,240C96,224,192,192,288,176C384,160,480,160,576,170.7C672,181,768,203,864,213.3C960,224,1056,224,1152,202.7C1248,181,1344,139,1392,117.3L1440,96V320H0Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
