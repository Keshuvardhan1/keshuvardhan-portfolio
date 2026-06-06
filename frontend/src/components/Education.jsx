import React from 'react';

export default function Education() {
  return (
    <section id="education" className="pt-12 pb-24 px-4 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-16" data-aos="fade-right">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Education</h2>
          <div className="h-1 flex-grow bg-gradient-to-r from-emerald-500/50 to-transparent rounded-full"></div>
        </div>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-aos="fade-up">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkBg bg-emerald-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <i className="fas fa-graduation-cap text-sm"></i>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-darkCard border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">Bachelor of Engineering (B.E) - ECE</h3>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-4 text-sm tracking-wide">Sri Shanmugha College of Engineering and Technology | Salem</p>
              <ul className="list-none space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                <li className="flex gap-3"><i className="fas fa-calendar-alt text-emerald-500 mt-1 shrink-0"></i> 2020 - 2024</li>
                <li className="flex gap-3"><i className="fas fa-award text-emerald-500 mt-1 shrink-0"></i> Graduated with a CGPA of 8.1</li>
              </ul>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkBg bg-emerald-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <i className="fas fa-book text-sm"></i>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-darkCard border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">Intermediate (12th) - MPC</h3>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-4 text-sm tracking-wide">Narayana Educational Institutions | Vijayawada</p>
              <ul className="list-none space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                <li className="flex gap-3"><i className="fas fa-calendar-alt text-emerald-500 mt-1 shrink-0"></i> 2018 - 2020</li>
                <li className="flex gap-3"><i className="fas fa-award text-emerald-500 mt-1 shrink-0"></i> Qualified with a CGPA of 7.6</li>
              </ul>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkBg bg-emerald-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <i className="fas fa-school text-sm"></i>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-darkCard border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">10th Grade (SSC)</h3>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-4 text-sm tracking-wide">Sri Chaitanya Educational Institutions</p>
              <ul className="list-none space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                <li className="flex gap-3"><i className="fas fa-calendar-alt text-emerald-500 mt-1 shrink-0"></i> 2017 - 2018</li>
                <li className="flex gap-3"><i className="fas fa-award text-emerald-500 mt-1 shrink-0"></i> Qualified with a CGPA of 9.5</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}