'use client';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

interface SkillsProps {
  onSectionChange: (section: string) => void;
}

export default function Skills({ onSectionChange }: SkillsProps) {
  useEffect(() => {
    onSectionChange('skills');
  }, [onSectionChange]);

  const skills = ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'TypeScript'];

  return (
    <section id="skills" className="py-20 px-4 max-w-8xl mx-auto bg-white">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-12 text-black"
      >
        Skills
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-50 p-6 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-2xl font-bold mb-3 text-gray-900">{skill}</h3>
            <div className="w-full bg-gray-300 rounded-full h-2">
              <motion.div
                className="bg-yellow-400 h-2 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '90%' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
