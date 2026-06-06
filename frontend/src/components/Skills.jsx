import React from 'react';

export default function Skills() {
  return (
    <section id="skills" className="py-12 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16" data-aos="fade-right">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Technical Expertise</h2>
          <div className="h-1 flex-grow bg-gradient-to-r from-purple-500/50 to-transparent rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-xl text-purple-600 dark:text-purple-400"><i className="fas fa-code text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Python', 'JavaScript', 'TypeScript', 'Rust', 'PHP'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold tracking-wide border border-slate-200 dark:border-slate-700">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl text-blue-600 dark:text-blue-400"><i className="fas fa-globe text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Web Tech</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'Node.js', 'Express.js', 'React.js'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold tracking-wide border border-slate-200 dark:border-slate-700">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-sky-100 dark:bg-sky-900/40 rounded-xl text-sky-600 dark:text-sky-400"><i className="fas fa-layer-group text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Frameworks</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ExpressJS', 'ReactJS', 'Next.js'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold tracking-wide border border-slate-200 dark:border-slate-700">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up" data-aos-delay="300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl text-emerald-600 dark:text-emerald-400"><i className="fas fa-database text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Databases</h3>
            </div>
            <div className="flex flex-wrap gap-2">
               {['MySQL', 'PostgreSQL', 'MongoDB'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold tracking-wide border border-slate-200 dark:border-slate-700">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up" data-aos-delay="400">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-100 dark:bg-red-900/40 rounded-xl text-red-600 dark:text-red-400"><i className="fas fa-server text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">DevOps</h3>
            </div>
            <div className="flex flex-wrap gap-2">
               {['Git', 'Docker', 'CI/CD Pipelines'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold tracking-wide border border-slate-200 dark:border-slate-700">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow card-hover-glow" data-aos="fade-up" data-aos-delay="500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400"><i className="fas fa-users text-xl"></i></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Professional</h3>
            </div>
            <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-3 leading-relaxed">
              <li><i className="fas fa-check text-amber-500 mr-2"></i> Agile & Team Collaboration</li>
              <li><i className="fas fa-check text-amber-500 mr-2"></i> Critical Thinking & Problem Solving</li>
              <li><i className="fas fa-check text-amber-500 mr-2"></i> Time & Project Management</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}