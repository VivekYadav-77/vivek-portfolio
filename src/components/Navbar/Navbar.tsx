"use client";

import { useState, useEffect } from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import ColorThemeToggle from '../ThemeToggle/ColorThemeToggle';
import { INavLink } from '@/types';

interface NavbarProps {
  navLinks: INavLink[];
  resumeUrl?: string;
}

export default function Navbar({ navLinks, resumeUrl }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('terminal');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Typing effect state
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const fullText = "Vivek_Yadav";

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setTypingSpeed(150);
      } else {
        const nextText = isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1);

        setText(nextText);
        setTypingSpeed(isDeleting ? 50 : 150);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed]);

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

    navLinks.forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navLinks]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`
        fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50
        flex justify-between items-center px-8 py-3 rounded-full
        backdrop-blur-xl saturate-200 transition-all duration-300
        bg-surface-container/50 border border-outline/20 shadow-2xl
      `}
    >
      <div className="text-xl sm:text-2xl font-black text-primary tracking-tighter font-headline">
        <a href="#" className="text-xl sm:text-2xl font-black tracking-tighter font-mono group flex items-center min-w-[140px] sm:min-w-[180px]">
          <span className="text-on-surface-variant mr-1 sm:mr-2 group-hover:text-primary transition-colors">~/</span>
          <span className="text-on-surface">{firstPart}</span>
          <span className="text-primary">{secondPart}</span>
          <span className="w-2 sm:w-2.5 h-5 sm:h-6 bg-primary ml-1 animate-pulse"></span>
        </a>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(({ name, sectionId }) => (
          <a
            key={sectionId}
            href={`#${sectionId}`}
            onClick={(e) => scrollToSection(e, sectionId)}
            className={`font-headline font-bold tracking-tight transition-colors ${
              activeSection === sectionId
                ? 'text-primary border-b-2 border-primary pb-1'
                : 'text-on-surface hover:text-primary'
            }`}
          >
            {name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-surface-variant/30 border border-outline/10 rounded-full p-1">
          <ColorThemeToggle />
          <ThemeToggle />
        </div>
        
        {resumeUrl && (
          <a 
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center justify-center p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            title="Download Resume"
          >
            <span className="material-symbols-outlined text-[20px]">download</span>
          </a>
        )}
        
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1 text-on-surface focus:outline-none"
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

      {isMobileMenuOpen && (
        <div
          className={`
            absolute top-full left-0 mt-4 w-full flex flex-col items-center gap-6 py-6 rounded-3xl md:hidden
            backdrop-blur-xl saturate-200 bg-surface border border-outline/20 shadow-2xl
          `}
        >
          {navLinks.map(({ name, sectionId }) => (
            <a
              key={sectionId}
              href={`#${sectionId}`}
              onClick={(e) => scrollToSection(e, sectionId)}
              className={`font-headline font-bold text-lg tracking-tight transition-colors ${
                activeSection === sectionId
                  ? 'text-primary'
                  : 'text-on-surface hover:text-primary'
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
