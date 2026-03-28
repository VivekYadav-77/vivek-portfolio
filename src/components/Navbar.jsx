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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // NEW: States for the typing effect
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const fullText = "Vivek_Yadav";

  // NEW: Typing effect logic
  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting && text === fullText) {
        // Pause at the end before erasing
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        // Pause before typing again
        setIsDeleting(false);
        setTypingSpeed(150); // Reset to normal typing speed
      } else {
        // Handle the actual typing or erasing
        const nextText = isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1);

        setText(nextText);
        // Make erasing faster than typing
        setTypingSpeed(isDeleting ? 50 : 150);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed]);

  // NEW: Split the typed text to maintain your distinct colors
  const firstPart = text.substring(0, 5); // "Vivek"
  const secondPart = text.substring(5);   // "_Yadav"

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
    setIsMobileMenuOpen(false);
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
        <a href="#" className="text-2xl font-black tracking-tighter font-mono group flex items-center min-w-[180px]">
          <span className="text-slate-400 dark:text-slate-500 mr-2 group-hover:text-indigo-500 transition-colors">~/</span>
          {/* NEW: Render the dynamic typed text parts here */}
          <span className="text-slate-900 dark:text-white">{firstPart}</span>
          <span className="text-indigo-500 dark:text-indigo-400">{secondPart}</span>
          <span className="w-2.5 h-6 bg-indigo-500 ml-1 animate-pulse"></span>
        </a>
      </div>

      {/* Desktop Navigation Links */}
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

      {/* Right Side Controls */}
      <div className="flex items-center gap-4">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1 text-slate-800 dark:text-slate-200 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div
          className={`
            absolute top-full left-0 mt-4 w-full flex flex-col items-center gap-6 py-6 rounded-3xl md:hidden
            backdrop-blur-xl saturate-200
            ${isDark
              ? 'bg-slate-950/90 border border-white/10 shadow-2xl'
              : 'bg-white/90 border border-white/40 shadow-2xl'
            }
          `}
        >
          {navLinks.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => scrollToSection(e, id)}
              className={`font-headline font-bold text-lg tracking-tight transition-colors ${
                activeSection === id
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-800 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-300'
              }`}
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}