import React from 'react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        
        <div className="flex-1 space-y-6 text-center lg:text-left w-full" data-aos="fade-up" data-aos-duration="1000">
          
          <div className="inline-block px-4 py-1.5 rounded-full bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 font-bold text-sm tracking-widest uppercase border border-sky-200 dark:border-sky-800/50 mb-2">
            Available for Work
          </div>
          
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight text-slate-900 dark:text-white break-words">
            Hi, I'm <br />
            <span className="gradient-text tracking-tight">Keshuvardhan</span>
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
            A Fullstack Web Developer bridging the gap between responsive, user-friendly frontend designs and robust backend architectures.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 pt-6">
            <a href="https://drive.google.com/file/d/10o_IClAnOhzlD2XVUA8225Zqy4VuzcMW/view?usp=sharing" download className="group relative flex h-12 md:h-14 items-center justify-center gap-2 rounded-xl bg-sky-500 px-8 font-bold text-white tracking-wide shadow-[0_0_20px_rgba(14,165,233,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-sky-400 w-full sm:w-auto">
              <span>Download Resume</span>
              <i className="fas fa-download text-sm transition-transform duration-300 group-hover:translate-y-1"></i>
            </a>
            
            <a href="#portfolio" className="flex h-12 md:h-14 items-center justify-center rounded-xl bg-slate-900 dark:bg-white px-8 font-bold text-white dark:text-slate-900 tracking-wide shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 dark:hover:bg-slate-200 w-full sm:w-auto">
              View Portfolio
            </a>
            
            <div className="flex items-center justify-center gap-3 sm:ml-2 mt-2 sm:mt-0 w-full sm:w-auto">
              <a href="https://github.com/Keshuvardhan1" target="_blank" rel="noreferrer" className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl border-2 border-slate-200 bg-white/50 dark:border-slate-700 dark:bg-darkCard text-slate-600 dark:text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-slate-900 hover:text-slate-900 dark:hover:border-white dark:hover:text-white shadow-sm">
                <i className="fab fa-github text-xl"></i>
              </a>
              <a href="https://www.linkedin.com/in/keshuvardhan-vuddanti-3a94aa272/" target="_blank" rel="noreferrer" className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl border-2 border-slate-200 bg-white/50 dark:border-slate-700 dark:bg-darkCard text-slate-600 dark:text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a66c2] hover:text-[#0a66c2] dark:hover:border-[#0a66c2] dark:hover:text-[#0a66c2] shadow-sm">
                <i className="fab fa-linkedin-in text-xl"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center w-full" data-aos="zoom-in" data-aos-duration="1000">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-full border-2 border-sky-400/20 dark:border-sky-400/30 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border-2 border-indigo-400/20 dark:border-indigo-400/30 animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-6 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-slate-200 dark:bg-slate-800">
              <img src="/Image 1.png" alt="Keshuvardhan Vuddanti" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}