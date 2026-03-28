import React from 'react';
import CodexEnvironment from '../Images/CodexEnvironment.png';
import Shortly from '../Images/Shortly.png';
import TheRoustingHouse from '../Images/TheRoustingHouse.png';
import GitMastry from '../Images/Git_Foundry.png';
import JavaFoundry from '../Images/DSAJAVA.png';

const projects = [
  {
    title: 'CODEX ENVIRONMENT',
    subtitle: 'DSA learning Platfom with AI',
    description: 'Codex Environment is a comprehensive Data Structures and Algorithms (DSA) learning platform designed to provide an interactive and immersive educational experience. It features algorithm visualizations, an AI-powered practice arena with Socratic hints, and a multi-language code execution engine.',
    tags: ['React', 'Express', 'Node.js','MongoDB'],
    number: '001',
    color: 'primary',
    link: 'https://github.com/VivekYadav-77/Codex-Environment',
    liveLink: 'https://codex-environment.vercel.app/',
    image: CodexEnvironment,
    offset: false,
  },
  {
    title: 'SHORTLY',
    subtitle: 'URL Shortener with Analytics',
    description: 'A production-inspired URL shortener built with Node.js, Express, MongoDB, Redis, and React, focused on security, performance, and fault-tolerant backend design.Unlike typical URL shorteners, this system is designed to continue functioning even if Redis (cache layer) is unavailable, ensuring reliability under real-world failure conditions.',
    tags: ['Redis', 'Node.js', 'Express','MongoDB','React','Redux'],
    number: '002',
    color: 'secondary',
    link: 'https://github.com/VivekYadav-77/URL-Shortener',
    liveLink: 'https://shortly-dev.vercel.app/',
    image: Shortly,
    offset: true,
  },
  {
    title: 'THE ROUSTING HOUSE',
    subtitle: 'Interactive Coffee Shop',
    description: 'A collaborative MERN stack project that simulates a real-world coffee shop, featuring menu browsing, order management, and a responsive user interface.',
    tags: ['React', 'Express', 'Node.js','MongoDB','Socket.io','Tailwind CSS'],
    number: '003',
    color: 'tertiary',
    link: 'https://github.com/VivekYadav-77/Coffee-Shop-Web-App',
    liveLink: 'https://the-roasting-house.vercel.app/',
    image: TheRoustingHouse,
    offset: false,
  },
  {
    title: 'GIT FOUNDARY',
    subtitle: 'Day-to-Day Git & Github Guide',
    description: 'Git Foundry is an interactive, single-page application (SPA) designed to take developers from version control beginners to Git masters.',
    tags: ['Html','CSS','JavaScript'],
    number: '004',
    color: 'secondary',
    link: 'https://github.com/VivekYadav-77/Git-Mastery-Spa',
    liveLink: ' https://vivekyadav-77.github.io/Git-Mastery-Spa/',
    image: GitMastry,
    offset: true,
  },
  {
    title: 'JAVA FOUNDARY',
    subtitle: 'Intractive DSA Algorithms with Questions',
    description: 'Multi-tenant marketplace engine with complex vendor onboarding workflows and automated billing reconciliation.',
    tags: ['JAVA','DSA'],
    number: '005',
    color: 'tertiary',
    link: 'https://github.com/VivekYadav-77/Java-Foundry',
    liveLink: 'https://github.com/VivekYadav-77/Java-Foundry', 
    image: JavaFoundry,
    offset: true,
  },
];

// 1. Define the complete Tailwind class names for each color theme
const colorStyles = {
  primary: {
    text: 'text-primary',
    bg: 'bg-primary',
    bg10: 'bg-primary/10',
    border: 'border-primary',
    border20: 'border-primary/20',
    border30: 'border-primary/30',
    hoverBg10: 'hover:bg-primary/10',
  },
  secondary: {
    text: 'text-secondary',
    bg: 'bg-secondary',
    bg10: 'bg-secondary/10',
    border: 'border-secondary',
    border20: 'border-secondary/20',
    border30: 'border-secondary/30',
    hoverBg10: 'hover:bg-secondary/10',
  },
  tertiary: {
    text: 'text-tertiary',
    bg: 'bg-tertiary',
    bg10: 'bg-tertiary/10',
    border: 'border-tertiary',
    border20: 'border-tertiary/20',
    border30: 'border-tertiary/30',
    hoverBg10: 'hover:bg-tertiary/10',
  }
};

function ProjectCard({ project }) {
  const { title, subtitle, description, tags, number, color, link, liveLink, image, offset } = project;
  
  // 2. Select the correct color theme based on the project's color property
  // We use a fallback to 'primary' just in case an invalid color is passed
  const theme = colorStyles[color] || colorStyles.primary;

  return (
    <div className={`group relative${offset ? ' md:mt-24' : ''}`}>
      <div className="isometric-card bg-surface-container border border-white/5 overflow-hidden rounded-lg">
        <img
          className="w-full aspect-video object-cover grayscale transition-all duration-700"
          src={image}
          alt={title}
        />
        <div className="absolute inset-0 glass-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center p-8 bg-black/80">
          
          {/* 3. Apply the statically defined Tailwind classes from the theme object */}
          <h3 className={`font-headline font-black text-3xl tracking-tight uppercase ${theme.text} mb-4`}>{title}</h3>
          <p className="font-body text-sm text-on-surface mb-6 leading-relaxed">{description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map(tag => (
              <span key={tag} className={`px-3 py-1 ${theme.bg10} border ${theme.border20} ${theme.text} text-[10px] uppercase font-bold rounded`}>
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 mt-2">
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 border ${theme.border} ${theme.text} ${theme.hoverBg10} transition-colors uppercase text-xs font-bold tracking-widest rounded`}
            >
              Repo <span className="material-symbols-outlined text-sm">code</span>
            </a>
            <a 
              href={liveLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 ${theme.bg} text-black hover:opacity-90 transition-opacity uppercase text-xs font-bold tracking-widest rounded`}
            >
              Visit <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

        </div>
        <div className="p-8 group-hover:opacity-0 transition-opacity">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-headline font-black text-3xl tracking-tight uppercase">{title}</h3>
            <span className={`font-label text-xs ${theme.text} border ${theme.border30} px-2 py-1`}>{number}</span>
          </div>
          <p className="font-body text-sm text-outline mb-2 leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="py-24 px-8 md:px-24 bg-surface relative overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-baseline mb-20">
          <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">BUILD_LOG</h2>
          <div className="text-right">
            <div className="font-label text-[10px] text-primary tracking-[0.3em] uppercase mb-1">Status: production</div>
            <div className="font-label text-[10px] text-outline tracking-[0.3em] uppercase">Iteration: 2024.04</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
          {projects.map(project => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}