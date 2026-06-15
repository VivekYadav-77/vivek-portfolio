"use client";
import { useState, useEffect, useRef } from 'react';
import { useRotatingTypewriter } from '@/hooks/useTypewriter';
import ContactForm from '../ContactForm/ContactForm';
import { getDownloadUrl, triggerDownload } from '@/utils/helpers';

export default function Footer({ owner, resumeUrl }: any) {
  const [showResumeMenu, setShowResumeMenu] = useState(false);
  const [showEmailMenu, setShowEmailMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileCopied, setMobileCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const emailMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const phrases = [
    "VIVEK_YADAV.INIT()",
    `System.out.println("Let's collaborate on your next big project.");`,
    `console.log("Available for high-impact roles.");`,
    `print("Looking for complex problems to solve.")`,
    `printf("Let's write clean, maintainable code.\\n");`,
    `fmt.Println("Ready for the next technical challenge.")`,
    `echo "Let's build something amazing together.";`
  ];

  const typewriterText = useRotatingTypewriter(phrases, 100, 50, 2000);

  // Close the dropdown if the user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowResumeMenu(false);
      }
      if (emailMenuRef.current && !emailMenuRef.current.contains(event.target)) {
        setShowEmailMenu(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setShowMobileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  const handleCopyEmail = () => {
    if(owner?.email) navigator.clipboard.writeText(owner.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShowEmailMenu(false);
    }, 2000);
  };

  const handleCopyMobile = () => {
    if(owner?.mobile) navigator.clipboard.writeText(owner.mobile);
    setMobileCopied(true);
    setTimeout(() => {
      setMobileCopied(false);
      setShowMobileMenu(false);
    }, 2000);
  };

  return (
    <footer className="py-32 px-12 bg-white dark:bg-[#050505] text-on-surface relative border-t border-black/5 dark:border-white/5" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-8 h-8">
              <code className="text-primary font-mono text-xl block" id="typewriter">
                {typewriterText}
              </code>
              <span className="w-2 h-6 bg-primary cursor-blink animate-pulse"></span>
            </div>

            <h2 className="font-headline text-[10vw] font-black leading-[0.85] tracking-tighter opacity-10 select-none absolute -left-20 pointer-events-none text-black dark:text-white">
              CONNECT_
            </h2>
            <h3 className="font-headline text-6xl font-bold mb-12 relative z-10 text-on-surface">
              Available for High-Impact Roles.
            </h3>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap gap-4 sm:gap-5 md:gap-6 text-[11px] sm:text-xs xl:text-sm font-label tracking-wider xl:tracking-widest uppercase items-center relative z-20">
            {owner?.github && (
              <a className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors flex items-center gap-2" href={owner.github} target="_blank" rel="noopener noreferrer">
                <i className="devicon-github-original text-base"></i> GITHUB
              </a>
            )}
            {owner?.linkedin && (
              <a className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors flex items-center gap-2" href={owner.linkedin} target="_blank" rel="noopener noreferrer">
                <i className="devicon-linkedin-plain text-base"></i> LINKEDIN
              </a>
            )}

            {/* Resume Dropdown Container */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowResumeMenu(!showResumeMenu)}
                className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showResumeMenu ? 'text-primary' : 'text-stone-600 dark:text-stone-400 hover:text-primary'}`}
              >
                <span className="material-symbols-outlined text-base">article</span> RESUME
              </button>

              {/* Popup Menu */}
              {showResumeMenu && (
                <div className="absolute bottom-full left-0 mb-4 bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[160px] transform transition-all z-50">
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-4 text-stone-600 dark:text-stone-300 hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-3 text-xs font-label uppercase tracking-wider border-b border-black/5 dark:border-white/5"
                    onClick={() => setShowResumeMenu(false)}
                  >
                    <span className="material-symbols-outlined text-[16px]">visibility</span> View
                  </a>
                  <button
                    onClick={() => {
                      triggerDownload(resumeUrl, 'Vivek_Yadav_Resume.pdf');
                      setShowResumeMenu(false);
                    }}
                    className="px-5 py-4 text-stone-600 dark:text-stone-300 hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-start gap-3 text-xs font-label uppercase tracking-wider w-full text-left"
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span> Download
                  </button>
                </div>
              )}
            </div>
            {/* Email Dropdown Container */}
            <div className="relative" ref={emailMenuRef}>
              <button
                onClick={() => {
                  setShowEmailMenu(!showEmailMenu);
                  setShowResumeMenu(false); // Close resume menu if open
                }}
                className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showEmailMenu ? 'text-primary' : 'text-stone-600 dark:text-stone-400 hover:text-primary'}`}
              >
                <span className="material-symbols-outlined text-base">mail</span> EMAIL
              </button>

              {/* Email Popup Menu */}
              {showEmailMenu && (
                <div className="absolute bottom-full left-0 mb-4 bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[220px] transform transition-all z-50">
                  <div className="px-5 py-4 border-b border-black/5 dark:border-white/5 flex items-center justify-center bg-stone-100 dark:bg-black/20">
                    <span className="text-stone-600 dark:text-stone-300 text-sm font-mono tracking-normal normal-case">
                      {owner?.email}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="px-5 py-4 text-stone-600 dark:text-stone-300 hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {copied ? 'check' : 'content_copy'}
                    </span>
                    {copied ? 'COPIED!' : 'COPY EMAIL'}
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Dropdown Container */}
            {owner?.mobile && (
              <div className="relative" ref={mobileMenuRef}>
                <button
                  onClick={() => {
                    setShowMobileMenu(!showMobileMenu);
                    setShowEmailMenu(false);
                    setShowResumeMenu(false);
                  }}
                  className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showMobileMenu ? 'text-primary' : 'text-stone-600 dark:text-stone-400 hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-base">phone_iphone</span> MOBILE
                </button>

                {/* Mobile Popup Menu */}
                {showMobileMenu && (
                  <div className="absolute bottom-full left-0 mb-4 bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[220px] transform transition-all z-50">
                    <div className="px-5 py-4 border-b border-black/5 dark:border-white/5 flex items-center justify-center bg-stone-100 dark:bg-black/20">
                      <span className="text-stone-600 dark:text-stone-300 text-sm font-mono tracking-normal normal-case whitespace-nowrap">
                        {owner?.mobile}
                      </span>
                    </div>
                    <button
                      onClick={handleCopyMobile}
                      className="px-5 py-4 text-stone-600 dark:text-stone-300 hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {mobileCopied ? 'check' : 'content_copy'}
                      </span>
                      {mobileCopied ? 'COPIED!' : 'COPY NUMBER'}
                    </button>
                    <a
                      href={`tel:${owner?.mobile.replace(/\s/g, '')}`}
                      className="px-5 py-4 text-stone-600 dark:text-stone-300 hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full border-t border-black/5 dark:border-white/5"
                    >
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      CALL NOW
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* IDE Contact Form */}
        <ContactForm email={owner?.email} />
      </div>
    </footer>
  );
}
