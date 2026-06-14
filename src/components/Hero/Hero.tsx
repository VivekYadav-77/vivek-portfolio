"use client";
import { useState, useEffect, useRef } from 'react';
import { IOwnerInfo } from "@/types";
import { getDownloadUrl } from "@/utils/helpers";

interface HeroProps {
  owner: IOwnerInfo;
  resumeUrl?: string;
  heroSubtitle?: string;
  whoamiMission?: string;
  whoamiPhilosophy?: string;
  whoamiStatus?: string;
}

export default function Hero({ owner, resumeUrl, heroSubtitle, whoamiMission, whoamiPhilosophy, whoamiStatus }: HeroProps) {
  const [showResumeMenu, setShowResumeMenu] = useState(false);
  const [showEmailMenu, setShowEmailMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileCopied, setMobileCopied] = useState(false);
  const [isImageActive, setIsImageActive] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const emailMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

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
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 overflow-hidden pt-32 lg:pt-24" id="home">
      
      {/* Background Marquee */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center opacity-20 pointer-events-none select-none">
        <div className="marquee-container -rotate-12 scale-150">
          <div className="marquee-content font-headline text-on-surface text-9xl uppercase tracking-tighter">
            REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE REACT NODE.JS JAVA KUBERNETES WEBRTC DOCKER REDIS NEXT.JS TYPESCRIPT AWS CI/CD MONGO DB SCALE
          </div>
        </div>
        <div className="marquee-container -rotate-12 scale-150 mt-12">
          <div className="marquee-content font-headline text-on-surface text-9xl uppercase tracking-tighter" style={{ animationDirection: 'reverse' }}>
            FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER FULL-STACK DISTRIBUTED REAL-TIME ARCHITECTURE MICROSERVICES BACKEND UI ENGINEER
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[100rem] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-16 lg:gap-32">
        
        {/* Left Side: Name and Terminal */}
        <div className="flex-1">
          <h1 className="font-headline font-black text-[clamp(2.5rem,11vw,10rem)] md:text-[clamp(4rem,10vw,10rem)] leading-[0.85] tracking-tighter text-on-surface mb-4 select-none relative z-20 uppercase">
            {owner.name}
          </h1>
          
          <h2 className="font-body text-xl md:text-2xl text-on-surface font-semibold mb-8 max-w-xl leading-relaxed relative z-20">
            {heroSubtitle || "Full-Stack Software Engineer building high-performance React applications and robust Node.js microservices."}
          </h2>

          <div className="flex flex-col gap-6 mb-10 relative z-20">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary/90 px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-1"
              >
                Contact Me
              </a>
              {resumeUrl && (
                <a 
                  href={getDownloadUrl(resumeUrl)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-primary text-primary hover:bg-primary/10 px-8 py-3.5 rounded-full font-bold transition-all hover:-translate-y-1"
                >
                  <span className="material-symbols-outlined text-xl">download</span>
                  Download Resume
                </a>
              )}
            </div>

            {/* Quick Info Links (Interactive Footer Style) */}
            <div className="flex flex-wrap gap-4 sm:gap-5 md:gap-6 text-[11px] sm:text-xs font-label tracking-wider uppercase items-center relative z-20 mt-4">
              {owner?.github && (
                <a className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2" href={owner.github} target="_blank" rel="noopener noreferrer">
                  <i className="devicon-github-original text-base"></i> GITHUB
                </a>
              )}
              {owner?.linkedin && (
                <a className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2" href={owner.linkedin} target="_blank" rel="noopener noreferrer">
                  <i className="devicon-linkedin-plain text-base"></i> LINKEDIN
                </a>
              )}

              {/* Resume Dropdown Container */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setShowResumeMenu(!showResumeMenu)}
                  className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showResumeMenu ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-base">article</span> RESUME
                </button>

                {/* Popup Menu */}
                {showResumeMenu && (
                  <div className="absolute top-full mt-2 left-0 bg-surface-container-high border border-outline/20 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[160px] transform transition-all z-50">
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-xs font-label uppercase tracking-wider border-b border-outline/10"
                      onClick={() => setShowResumeMenu(false)}
                    >
                      <span className="material-symbols-outlined text-[16px]">visibility</span> View
                    </a>
                    <a
                      href={getDownloadUrl(resumeUrl)}
                      download="Vivek_Yadav_Resume.pdf"
                      className="px-5 py-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors flex items-center gap-3 text-xs font-label uppercase tracking-wider"
                      onClick={() => setShowResumeMenu(false)}
                    >
                      <span className="material-symbols-outlined text-[16px]">download</span> Download
                    </a>
                  </div>
                )}
              </div>

              {/* Email Dropdown Container */}
              <div className="relative" ref={emailMenuRef}>
                <button
                  onClick={() => {
                    setShowEmailMenu(!showEmailMenu);
                    setShowResumeMenu(false);
                    setShowMobileMenu(false);
                  }}
                  className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showEmailMenu ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-base">mail</span> EMAIL
                </button>

                {/* Email Popup Menu */}
                {showEmailMenu && (
                  <div className="absolute top-full mt-2 left-0 bg-surface-container-high border border-outline/20 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[220px] transform transition-all z-50">
                    <div className="px-5 py-4 border-b border-outline/10 flex items-center justify-center bg-surface-container-highest">
                      <span className="text-on-surface text-sm font-mono tracking-normal normal-case">
                        {owner?.email}
                      </span>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="px-5 py-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full"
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
                    className={`transition-colors flex items-center gap-2 uppercase tracking-widest font-label text-sm ${showMobileMenu ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
                  >
                    <span className="material-symbols-outlined text-base">phone_iphone</span> MOBILE
                  </button>

                  {/* Mobile Popup Menu */}
                  {showMobileMenu && (
                    <div className="absolute top-full mt-2 left-0 bg-surface-container-high border border-outline/20 rounded-lg shadow-2xl overflow-hidden flex flex-col min-w-[220px] transform transition-all z-50">
                      <div className="px-5 py-4 border-b border-outline/10 flex items-center justify-center bg-surface-container-highest">
                        <span className="text-on-surface text-sm font-mono tracking-normal normal-case whitespace-nowrap">
                          {owner?.mobile}
                        </span>
                      </div>
                      <button
                        onClick={handleCopyMobile}
                        className="px-5 py-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {mobileCopied ? 'check' : 'content_copy'}
                        </span>
                        {mobileCopied ? 'COPIED!' : 'COPY NUMBER'}
                      </button>
                      <a
                        href={`tel:${owner?.mobile.replace(/\s/g, '')}`}
                        className="px-5 py-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-3 text-xs font-label uppercase tracking-wider w-full border-t border-outline/10"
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

          <div className="w-full max-w-2xl bg-surface-container-lowest border border-outline/20 p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="scanline absolute inset-0 pointer-events-none opacity-20"></div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="ml-4 font-label text-[10px] text-on-surface-variant tracking-widest uppercase">system_operator@{owner.name.toLowerCase().replace(' ', '')}:~$ whoami --verbose</span>
            </div>
            <div className="font-label text-secondary leading-relaxed tracking-wide">
              <span className="text-primary">&gt;</span> Identity: {owner.name}, Full-Stack Developer
              <br />
              <span className="text-primary">&gt;</span> Mission: {whoamiMission || "Crafting scalable, high-performance web applications that solve complex problems."}
              <br />
              <span className="text-primary">&gt;</span> Philosophy: {whoamiPhilosophy || "Code should be clean, architectures robust, and user experiences seamless."}
              <br />
              <span className="text-primary">&gt;</span> Status: {whoamiStatus || "Open to creating the next big thing."}
              <br />
              <span className="animate-cursor-blink">_</span>
            </div>
          </div>
        </div>

        {/* Right Side: Thematic Profile Image HUD */}
        <div className="relative w-full md:w-[450px] lg:w-[600px] aspect-[4/5] mt-12 md:mt-0 flex items-center justify-center p-4 shrink-0">
          
          {/* Sci-Fi HUD Corner Brackets */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/40 opacity-70"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/40 opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/40 opacity-70"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/40 opacity-70"></div>

          {/* Main Image Wrapper */}
          <div 
            className="relative w-full h-full overflow-hidden bg-black/50 shadow-2xl group border border-primary/10 cursor-pointer"
            onClick={() => setIsImageActive(!isImageActive)}
          >
            
            <img
              src={owner.avatarUrl || "/images/VYimage.jpeg"} 
              alt={owner.name}
              className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                isImageActive ? 'grayscale-0 opacity-100' : 'grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100'
              }`}
            />

            {/* Texture Overlays */}
            <div className={`absolute inset-0 z-10 mix-blend-overlay pointer-events-none transition-opacity duration-700 ${
              isImageActive ? 'opacity-10' : 'opacity-40 group-hover:opacity-10'
            }`}>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            {/* Static Scanline Accent */}
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-primary/30 shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20 pointer-events-none"></div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none"></div>

            {/* Thematic System Text */}
            <div className="absolute bottom-4 left-4 z-20 font-mono text-[9px] md:text-[10px] text-primary/70 whitespace-pre flex flex-col gap-1 tracking-widest pointer-events-none">
              <span>SYS.OP: {owner.name.toUpperCase()}</span>
              <span>ROLE: {owner.role.toUpperCase()}</span>
              <span>NODE_01: {owner.location.toUpperCase()} [ACTIVE]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
