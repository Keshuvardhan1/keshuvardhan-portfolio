import React from 'react';

export default function Credentials() {
  return (
    <section id="credentials" className="py-24 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-10" data-aos="fade-right">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Professional Credentials</h2>
              <div className="h-1 flex-grow bg-gradient-to-r from-amber-500/50 to-transparent rounded-full"></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'MongoDB Certificate', org: 'Great Learning', icon: 'fa-certificate', color: 'amber' },
                { title: 'ExpressJS Certificate', org: 'Great Learning', icon: 'fa-certificate', color: 'amber' },
                { title: 'ReactJS Certificate', org: 'Great Learning', icon: 'fa-certificate', color: 'amber' },
                { title: 'Foundations of UX Design', org: 'Google (Coursera)', icon: 'fa-google', color: 'blue' },
                { title: 'Data Analytics Professional', org: 'Google (Coursera)', icon: 'fa-google', color: 'blue' },
                { title: 'Core Python for Everyone', org: 'Udemy', icon: 'fa-python', color: 'indigo' },
                { title: 'AI Tools Workshop', org: 'be10X', icon: 'fa-robot', color: 'rose' },
                { title: 'Network Essentials', org: 'Cisco', icon: 'fa-network-wired', color: 'sky' },
                { title: 'Cybersecurity Foundations', org: 'Futureskills Prime', icon: 'fa-shield-alt', color: 'emerald' },
              ].map((cert, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-darkCard border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow" data-aos="fade-up" data-aos-delay={100 + (index * 50)}>
                  <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-${cert.color}-100 dark:bg-${cert.color}-900/40 text-${cert.color}-600 dark:text-${cert.color}-400`}>
                    <i className={`fab ${cert.icon} fas ${cert.icon}`}></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{cert.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tracking-wide mt-0.5">{cert.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-10" data-aos="fade-left">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Language Proficiency</h2>
              <div className="h-1 flex-grow bg-gradient-to-r from-teal-500/50 to-transparent rounded-full"></div>
            </div>
            <div className="bg-white dark:bg-darkCard rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6 shadow-sm" data-aos="fade-up" data-aos-delay="200">
              {[
                { name: 'English', level: 'Fluent', percent: '90%' },
                { name: 'Telugu', level: 'Fluent', percent: '95%' },
                { name: 'Hindi', level: 'Proficient', percent: '75%' },
                { name: 'Tamil', level: 'Basic', percent: '30%' },
              ].map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-bold text-slate-900 dark:text-white">{lang.name}</span>
                    <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 tracking-wide">{lang.level}</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                    <div className="bg-teal-500 h-2 rounded-full" style={{ width: lang.percent }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}