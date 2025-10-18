'use client';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import Image from "next/image";

interface AboutProps {
  onSectionChange: (section: string) => void;
}

export default function About({ onSectionChange }: AboutProps) {
  useEffect(() => {
    onSectionChange('about');
  }, [onSectionChange]);

  return (
    <section id="about" className="py-20 px-6 sm:px-10 lg:px-20 bg-white">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-12 text-black"
      >
        About me
      </motion.h2>

      {/* Responsive Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Profile Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-yellow-400 overflow-hidden flex items-center justify-center">
            <Image
              src="/gi.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left px-2 sm:px-0"
        >
          <p className="text-lg mb-6 text-gray-800 leading-relaxed">
           Hi! I’m Anoushaa Baig, a dedicated AI and Python student at GIAIC (Governor Initiative for Artificial Intelligence and Computing). I’m deeply passionate about exploring Agentic AI, Python programming, and modern web development using Next.js, React, and TypeScript.

I enjoy creating smart and interactive projects like Library Manager, Password Strength Meter, and Secure Data Encryption System, blending creativity with problem-solving to build impactful digital solutions.

I’m continuously learning and pushing my boundaries to grow into a skilled AI developer ready to shape the future with innovation and technology.
          </p>
          {/* <ul className="space-y-2 text-gray-800 mb-6">
            <li>• 5+ years in web development</li>
            <li>• Based in [Your City]</li>
            <li>• Open to collaborations</li>
          </ul> */}
          <a
            href="/resume.pdf"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2 px-4 rounded transition"
            download
          >
            Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
