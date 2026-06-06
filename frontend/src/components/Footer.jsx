import React from 'react';

export default function Footer() {
  return (
    <footer id="contact" className="py-12 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-darkBg/50 glass scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-slate-900 dark:text-white font-bold text-xl mb-1 font-heading">Keshuvardhan Vuddanti</p>
          <p className="text-slate-500 text-sm tracking-wide">Crafting digital experiences.</p>
        </div>
        <div className="flex gap-6">
          <a href="https://github.com/Keshuvardhan1" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-all"><i className="fab fa-github text-lg"></i></a>
          <a href="https://www.linkedin.com/in/keshuvardhan-vuddanti-3a94aa272/" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-all"><i className="fab fa-linkedin text-lg"></i></a>
          <a href="mailto:keshuvardhan4299@gmail.com" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-all"><i className="fas fa-envelope text-lg"></i></a>
        </div>
      </div>
    </footer>
  );
}