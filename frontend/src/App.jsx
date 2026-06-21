import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Portfolio from './components/Portfolio';
import Credentials from './components/Credentials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    AOS.init({ once: true, offset: 50 });
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Portfolio />
        <Credentials />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;