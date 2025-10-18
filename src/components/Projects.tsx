'use client';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import Image from "next/image";

interface ProjectsProps {
  onSectionChange: (section: string) => void;
}

const projects = [
  {
    id: 1,
    title: 'Project One',
    description: 'Showcasing a custom CSS portfolio, this fully responsive design adapts seamlessly across all devices. Whether viewed on desktop, tablet, or mobile, it offers an intuitive user experience with clean, elegant styling.',
    image: '/pf.png',
    link: 'https://portfolio-jqah.vercel.app/',
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'An interactive AI chatbot built with Streamlit, offering intelligent, real-time responses with a clean user experience.',
    image: '/neura.png',
    link: 'https://smart-chatbot-by-gemini.streamlit.app/',
  },
  {
    id: 3,
    title: 'Project Three',
    description: 'Crafted using Figma and Tailwind CSS, this minimalist portfolio emphasizes clean visuals and modern design. Designed to highlight content with powerful simplicity and cohesive aesthetic.',
    image: '/porto.png',
    link: 'https://personal-portfolio-delta-sepia.vercel.app/',
  },
  {
    id: 4,
    title: 'Project Four',
    description: 'Modern blog website built with Next.js and Sanity CMS, allowing easy content management and a clean, responsive design.',
    image: '/novels.png',
    link: 'https://blog-website-3a5p.vercel.app/',
  },
  {
    id: 5,
    title: 'Project Five',
    description: 'A clean, responsive product catalogue site built with modern web tools. Developed interactive navigation, responsive layout, and optimized images to deliver a smooth shopping experience on all devices.',
    image: '/avion.png',
    link: 'https://q2-hackhathon-21ia.vercel.app/',
  },
  {
    id: 6,
    title: 'Project Six',
    description: 'An interactive unit conversion utility using Streamlit, allowing seamless, real-time transformations between measurement units with zero friction.',
    image: '/unit.png',
    link: 'https://unit-converter-byanoushabaig.streamlit.app/',
  },
];

export default function Projects({ onSectionChange }: ProjectsProps) {
  useEffect(() => {
    onSectionChange('projects');
  }, [onSectionChange]);

  return (
    <section id="projects" className="py-20 px-6 sm:px-10 lg:px-20 bg-white">
      {/* <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center mb-16 text-black relative inline-block"
        >
          Projects
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-yellow-400 rounded"></span>
        </motion.h2> */}
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold mb-16 text-black relative inline-block"
         >
           Projects
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-yellow-400 rounded"></span>
         </motion.h2>

        {/* ✅ Responsive grid with spacing */}
        <div className="flex flex-col space-y-16">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className={`flex flex-col md:flex-row ${
                  !isEven ? 'md:flex-row-reverse' : ''
                } items-center gap-10`}
              >
                {/* Image Section */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-full md:w-1/2 flex justify-center"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="w-full sm:w-[90%] h-64 sm:h-72 lg:h-80 object-cover rounded-lg shadow-md"
                  />
                </motion.div>

                {/* Text Section */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-full md:w-1/2 text-center md:text-left px-2 sm:px-0"
                >
                  <h3 className="text-2xl font-bold mb-4 text-black">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 mb-6 max-w-lg mx-auto md:mx-0">
                    {project.description}
                  </p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-2 border-2 border-yellow-400 text-yellow-600 font-semibold rounded hover:bg-yellow-400 hover:text-white transition"
                  >
                    View Project
                  </a>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
