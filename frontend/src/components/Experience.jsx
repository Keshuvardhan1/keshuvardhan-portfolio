import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="pt-24 pb-12 px-4 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-16" data-aos="fade-right">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Experience</h2>
          <div className="h-1 flex-grow bg-gradient-to-r from-sky-500/50 to-transparent rounded-full"></div>
        </div>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-aos="fade-up">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkBg bg-sky-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <i className="fas fa-briefcase text-sm"></i>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-darkCard border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">Web Developer Intern</h3>
              </div>
              <p className="text-sky-600 dark:text-sky-400 font-semibold mb-4 text-sm tracking-wide">Qveto Technologies | June 2025 - Sep 2025</p>
              <ul className="list-none space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                <li className="flex gap-3"><i className="fas fa-check-circle text-sky-500 mt-1 shrink-0"></i> Built MSN homepage from scratch using React.js and Next.js.</li>
                <li className="flex gap-3"><i className="fas fa-check-circle text-sky-500 mt-1 shrink-0"></i> Integrated APIs to dynamically display news cards.</li>
              </ul>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkBg bg-indigo-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <i className="fas fa-laptop-code text-sm"></i>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-darkCard border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">Web Developer Intern</h3>
              </div>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-4 text-sm tracking-wide">E2 Infosystems | April 2024 - June 2024</p>
              <ul className="list-none space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                <li className="flex gap-3"><i className="fas fa-check-circle text-indigo-500 mt-1 shrink-0"></i> Developed responsive web apps using modern UI frameworks.</li>
                <li className="flex gap-3"><i className="fas fa-check-circle text-indigo-500 mt-1 shrink-0"></i> Optimised code, leading to a 20% performance improvement.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}