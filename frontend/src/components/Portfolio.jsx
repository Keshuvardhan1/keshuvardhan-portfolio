import React from 'react';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-4 bg-slate-100/50 dark:bg-slate-900/20 border-t border-slate-200/50 dark:border-slate-800/50 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16" data-aos="fade-right">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Portfolio</h2>
          <div className="h-1 flex-grow bg-gradient-to-r from-sky-500/50 to-transparent rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-sky-100 dark:bg-sky-900/40 rounded-xl text-sky-600 dark:text-sky-400"><i className="fas fa-rss text-2xl"></i></div>
              <a href="https://news-board-a.netlify.app/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><i className="fas fa-external-link-alt text-xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">News Board App</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">A dynamic application featuring seamless API integration to fetch and display the latest articles and updates.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-sky-700 dark:text-sky-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">JavaScript</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">APIs</span> 
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl text-indigo-600 dark:text-indigo-400"><i className="fas fa-newspaper text-2xl"></i></div>
              <a href="https://github.com/Roshan017/MSN_QVETO" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"><i className="fab fa-github text-2xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">MSN News Clone</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">A responsive clone replicating top headlines and weather updates using React components and dynamic APIs.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">React.js</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Next.js</span> 
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-teal-100 dark:bg-teal-900/40 rounded-xl text-teal-600 dark:text-teal-400"><i className="fas fa-chart-line text-2xl"></i></div>
              <a href="https://finance-dashboard-live.netlify.app/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"><i className="fas fa-external-link-alt text-xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-teal-500 dark:group-hover:text-teal-400 transition-colors">Finance Dashboard</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">Comprehensive financial tracking interface displaying data metrics, analytics, and responsive charting.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-teal-700 dark:text-teal-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Frontend</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Analytics</span> 
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl text-emerald-600 dark:text-emerald-400"><i className="fas fa-tasks text-2xl"></i></div>
              <a href="https://keshuvardhantaskmanager.netlify.app/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"><i className="fas fa-external-link-alt text-xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">Task Manager</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">Productivity organizational tool allowing users to track, update, and manage daily objectives seamlessly.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Web App</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">State Mgmt</span> 
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="400">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-xl text-purple-600 dark:text-purple-400"><i className="fas fa-rocket text-2xl"></i></div>
              <a href="https://keshuvardhan1.github.io/Velocity/index.html#" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"><i className="fas fa-external-link-alt text-xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-purple-500 dark:group-hover:text-purple-400 transition-colors">Velocity Landing Page</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">A sleek, modern landing page demonstrating high-fidelity CSS styling and smooth layout structuring.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-purple-700 dark:text-purple-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">HTML/CSS</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Design</span> 
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 md:p-8 card-hover-glow transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col h-full group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="500">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl text-blue-600 dark:text-blue-400"><i className="fas fa-flask text-2xl"></i></div>
              <a href="https://github.com/Keshuvardhan1/eCourts-Scraper" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"><i className="fab fa-github text-2xl"></i></a>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">Pharma Data Extractor</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-6 flex-grow leading-relaxed">CLI-based Python app to fetch PubMed research papers, filter by company affiliation, and export to CSV.</p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-blue-700 dark:text-blue-300">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Python</span> 
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full tracking-wide">Automation</span> 
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}