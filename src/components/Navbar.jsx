import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { name: 'About', id: 'terminal' },
  { name: 'Stack', id: 'stack' },
  { name: 'Projects', id: 'projects' },
  { name: 'Validation', id: 'certs' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('terminal');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav 
      className={`
        fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50
        flex justify-between items-center px-8 py-3 rounded-full
        /* --- THE GLOSSY TRANSPARENT EFFECT --- */
        backdrop-blur-xl saturate-200
        transition-all duration-300
        ${isDark 
          ? 'bg-slate-950/20 border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.3)]' 
          : 'bg-white/20 border border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_8px_32px_rgba(0,0,0,0.05)]'
        }
      `}
    >
      <div className="text-2xl font-black text-indigo-500 dark:text-indigo-400 tracking-tighter font-headline">
        <a href="#" className="text-2xl font-black tracking-tighter font-mono group flex items-center">
  <span className="text-slate-400 dark:text-slate-500 mr-2 group-hover:text-indigo-500 transition-colors">~/</span>
  <span className="text-slate-900 dark:text-white">vivek</span>
  <span className="text-indigo-500 dark:text-indigo-400">_yadav</span>
  <span className="w-2.5 h-6 bg-indigo-500 ml-1 animate-pulse"></span>
</a>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(({ name, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => scrollToSection(e, id)}
            className={`font-headline font-bold tracking-tight transition-colors ${
              activeSection === id
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500 pb-1'
                : 'text-slate-800 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-300'
            }`}
          >
            {name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </nav>
  );
}