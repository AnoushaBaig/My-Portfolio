'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="overflow-x-hidden">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero onSectionChange={setActiveSection} />
        <About onSectionChange={setActiveSection} />
        <Projects onSectionChange={setActiveSection} />
        <Skills onSectionChange={setActiveSection} />
        <Contact />
      </main>
    </div>
  );
}