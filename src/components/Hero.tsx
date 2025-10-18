'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface HeroProps {
  onSectionChange: (section: string) => void;
}

export default function Hero({ onSectionChange }: HeroProps) {
  useEffect(() => {
    onSectionChange('home');
  }, [onSectionChange]);

  return (
    <section
      className="
        relative bg-[#f9fafb]
        flex flex-col-reverse md:flex-row
        items-center justify-between
        px-6 sm:px-10 lg:px-20
        py-16
        overflow-hidden
        min-h-[90vh] md:min-h-screen
      "
    >
      {/* Left Side */}
      <motion.div
        className="w-full md:w-1/2 z-10 text-center md:text-left mt-10 md:mt-0"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <p className="text-yellow-500 font-semibold uppercase mb-2">UI/UX Designer</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-snug">
          Hello, my name is <br />
          Anousha Baig
        </h1>
        <p className="text-gray-600 mb-6 max-w-md mx-auto md:mx-0"> 
           Passionate about Generative AI, Web 3.0, and the Metaverse.
           Exploring the future of technology by creating intelligent, immersive, and human-centered digital experiences.   </p>
        <div className="flex justify-center md:justify-start gap-4 flex-wrap">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded transition">
            Projects
          </button>
          <button
           onClick={() => window.open("https://www.linkedin.com/in/anousha-baig-021a832b6/", "_blank")}
           className="border border-black px-6 py-2 rounded text-gray-500 hover:bg-yellow-500">
            LinkedIn
          </button>
        </div>
      </motion.div>

      {/* Right Side - Image */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center items-end relative z-10"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <Image
          src="/go.png"
          alt="Anousha Baig"
          width={400}
          height={500}
          className="z-10 relative object-contain w-[70%] sm:w-[60%] md:w-[80%] lg:w-[70%] h-auto"
        />
      </motion.div>

      {/* Yellow SVG Background */}
      <svg
        className="absolute right-0 top-0 h-full w-1/2 z-0 hidden md:block pointer-events-none"
        viewBox="0 0 400 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C300,150 300,650 0,800 L400,800 L400,0 Z"
          fill="#facc15"
        />
      </svg>
    </section>
  );
}
