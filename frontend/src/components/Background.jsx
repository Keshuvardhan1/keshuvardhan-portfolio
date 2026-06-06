import React from 'react';

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 bg-grid-pattern z-[-1] pointer-events-none"></div>
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-sky-400/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none z-[-1]"></div>
    </>
  );
}