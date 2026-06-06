import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('color-theme') === 'dark' || 
             (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return true;
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  }, [isDark]);

  const navLinks = ['Experience', 'Expertise', 'Education', 'Portfolio', 'Credentials', 'Contact'];

  return (
    <nav className="fixed w-full z-50 glass bg-white/70 dark:bg-darkBg/70 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        <a href="#" className="font-heading text-2xl font-black tracking-tight text-slate-900 dark:text-white z-50">
          KV<span className="text-sky-500 dark:text-sky-400">.</span>
        </a>
        
        <div className="flex items-center gap-2 md:gap-4 text-sm font-semibold">
          
          <div className="hidden lg:flex space-x-6 tracking-wider mr-4">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={link === 'Expertise' ? '#skills' : `#${link.toLowerCase()}`} 
                className="relative text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors after:block after:absolute after:h-[2px] after:bg-sky-500 dark:after:bg-sky-400 after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-center after:-bottom-1"
              >
                {link}
              </a>
            ))}
          </div>

          <button 
            onClick={() => setIsDark(!isDark)}
            className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none rounded-lg text-sm p-2.5 transition-colors z-50"
            aria-label="Toggle Dark Mode"
          >
            <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'} text-lg`}></i>
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none rounded-lg p-2.5 transition-colors z-50"
            aria-label="Toggle Mobile Menu"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
          </button>
        </div>
      </div>

      <div 
        className={`lg:hidden absolute w-full left-0 bg-white/95 dark:bg-darkBg/95 glass border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 py-6 shadow-xl' : 'max-h-0 py-0 border-transparent dark:border-transparent'
        }`}
      >
        <div className="flex flex-col px-6 space-y-5 text-center font-heading font-bold text-lg tracking-wider">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={link === 'Expertise' ? '#skills' : `#${link.toLowerCase()}`} 
              onClick={() => setIsMobileMenuOpen(false)} // Close menu when a link is clicked
              className="block text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}