import CodexEnvironment from '../Images/CodexEnvironment.png';
import Shortly from '../Images/Shortly.png';
import TheRoustingHouse from '../Images/TheRoustingHouse.png';
import GitMastry from '../Images/Git_Foundry.png';
import JavaFoundry from '../Images/DSAJAVA.png';

export const projects = [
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
export const colorStyles = {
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
